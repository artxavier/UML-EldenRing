import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import { MagicStrategy } from "./MagicStrategy.js";
import { Incantation } from "../weapons/Incantation.js";
import { CastIncantationCommand } from "../combat/CastIncantationCommand.js";

/** Selects and casts a memorized Incantation using an equipped sacred seal. */
export class IncantationStrategy extends MagicStrategy {
  constructor() {
    super();
  }
  selectAction(actor: Combatant, target: Combatant): CombatCommand {
    const catalyst = this.getCatalyst(actor);
    const incantation = actor.core.loadout.memorizedSpells.find(
      (spell) => spell instanceof Incantation,
    );
    if (!incantation) {
      throw new Error("No memorized incantation");
    }
    return new CastIncantationCommand(incantation, catalyst);
  }
}
