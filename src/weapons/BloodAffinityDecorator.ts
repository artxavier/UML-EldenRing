import type { Attributes } from "../beings/Attributes.js";
import type { DamageSource } from "./DamageSource.js";
import { WeaponDecorator } from "./WeaponDecorator.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import { StatusApplication } from "../status/StatusApplication.js";

/** WeaponDecorator adding arcane-scaled Hemorrhage buildup to a weapon's DamagePacket. */
export class BloodAffinityDecorator extends WeaponDecorator {
  constructor(
    wraps: DamageSource,
    public readonly grants: StatusApplication,
    arcaneScaling: number = 1,
  ) {
    super(wraps);
    this.arcaneScaling = arcaneScaling;
  }
  private readonly arcaneScaling: number;
  override calculateDamage(_stats: Attributes): DamagePacket {
    const packet = this.wraps.calculateDamage(_stats);
    const buildup = Math.floor(
      this.grants.buildupAmount *
        (1 + this.arcaneScaling * (_stats.arcane / 99)),
    );
    return new DamagePacket(
      packet.damages,
      [
        ...packet.statusApplications,
        new StatusApplication(this.grants.effect, buildup),
      ],
      packet.poiseDamage,
      packet.godSlaying,
    );
  }
}
