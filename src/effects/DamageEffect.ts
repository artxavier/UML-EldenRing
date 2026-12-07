import type { Combatant } from "../beings/Combatant.js";
import type { DamagePacket } from "../damage/DamagePacket.js";
import type { Effect } from "./Effect.js";
/** Applies a calculated DamagePacket to a target Combatant. */
export class DamageEffect implements Effect {
  constructor(public readonly packet: DamagePacket) {}
  apply(_actor: Combatant, target: Combatant): void {
    target.receiveDamage(this.packet);
  }
}
