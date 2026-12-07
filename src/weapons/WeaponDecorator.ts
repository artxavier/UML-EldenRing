import type { Attributes } from "../beings/Attributes.js";
import type { DamagePacket } from "../damage/DamagePacket.js";
import type { DamageSource } from "./DamageSource.js";
import type { ResourceCost } from "../core/ResourceCost.js";
import type { StatusApplication } from "../status/StatusApplication.js";

/** Abstract Decorator wrapping a DamageSource to layer elemental damage or status buildup. */
export abstract class WeaponDecorator implements DamageSource {
  constructor(public readonly wraps: DamageSource) {}
  public readonly applications: readonly StatusApplication[] = [];
  abstract calculateDamage(stats: Attributes): DamagePacket;
  get cost(): ResourceCost {
    return this.wraps.cost;
  }
}
