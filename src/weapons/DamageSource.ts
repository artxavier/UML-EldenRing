import type { Attributes } from "../beings/Attributes.js";
import type { DamagePacket } from "../damage/DamagePacket.js";
import type { ResourceCost } from "../core/ResourceCost.js";
import type { StatusApplication } from "../status/StatusApplication.js";

/** Strategy/Decorator interface for any weapon or wrapper capable of calculating DamagePackets and resource costs. */
export interface DamageSource {
  calculateDamage(stats: Attributes): DamagePacket;
  readonly cost: ResourceCost;
  readonly applications: readonly StatusApplication[];
}
