import type { Attributes } from "../beings/Attributes.js";
import type { DamageType } from "../enums/DamageType.js";
import type { StatusApplication } from "../status/StatusApplication.js";
import type { DamageSource } from "./DamageSource.js";
import { WeaponDecorator } from "./WeaponDecorator.js";
import { DamagePacket } from "../damage/DamagePacket.js";

/** WeaponDecorator coating a weapon with temporary elemental damage and status applications. */
export class FireGreaseDecorator extends WeaponDecorator {
  constructor(
    wraps: DamageSource,
    public readonly addedElement: DamageType,
    applications: StatusApplication[] = [],
  ) {
    super(wraps);
    this.applications = applications;
  }
  public override readonly applications: readonly StatusApplication[];
  override calculateDamage(_stats: Attributes): DamagePacket {
    const packet = this.wraps.calculateDamage(_stats);
    const damages = new Map(packet.damages);
    damages.set(
      this.addedElement,
      (damages.get(this.addedElement) ?? 0) +
        Math.floor(packet.totalDamage * 0.1),
    );
    return new DamagePacket(
      damages,
      [...packet.statusApplications, ...this.applications],
      packet.poiseDamage,
      packet.godSlaying,
    );
  }
}
