import type { Combatant } from "../beings/Combatant.js";
import type { ActionResult } from "./ActionResult.js";

/** Command pattern interface encapsulating an executable combat action and its ActionResult. */
export interface CombatCommand {
  execute(actor: Combatant, target: Combatant): ActionResult;
}
