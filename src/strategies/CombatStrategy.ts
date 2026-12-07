import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";

/** Strategy pattern interface selecting the next CombatCommand for an acting Combatant. */
export interface CombatStrategy {
  selectAction(actor: Combatant, target: Combatant): CombatCommand;
}
