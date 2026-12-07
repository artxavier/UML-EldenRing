import type { Combatant } from "../beings/Combatant.js";
/** Command result interface representing an atomic state change applied to a combat target. */
export interface Effect {
  apply(actor: Combatant, target: Combatant): void;
}
