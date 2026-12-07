import type { Combatant } from "../beings/Combatant.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import { Catalyst } from "../weapons/Catalyst.js";
/** Abstract base strategy providing helper access to the actor's equipped Catalyst. */
export abstract class MagicStrategy implements CombatStrategy {
  constructor() {}
  protected getCatalyst(actor: Combatant): Catalyst {
    for (const item of actor.core.loadout.hands) {
      if (item instanceof Catalyst) {
        return item;
      }
    }
    throw new Error("No equipped catalyst");
  }
  abstract selectAction(actor: Combatant, target: Combatant): CombatCommand;
}
