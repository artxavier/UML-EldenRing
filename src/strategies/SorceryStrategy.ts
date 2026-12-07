import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import { MagicStrategy } from "./MagicStrategy.js";
import { Sorcery } from "../weapons/Sorcery.js";
import { CastSorceryCommand } from "../combat/CastSorceryCommand.js";

/** Selects and casts a memorized Sorcery using an equipped glintstone staff. */
export class SorceryStrategy extends MagicStrategy {
  constructor() {
    super();
  }
  selectAction(actor: Combatant, target: Combatant): CombatCommand {
    const catalyst = this.getCatalyst(actor);
    const sorcery = actor.core.loadout.memorizedSpells.find(
      (spell) => spell instanceof Sorcery,
    );
    if (!sorcery) {
      throw new Error("No memorized sorcery");
    }
    return new CastSorceryCommand(sorcery, catalyst);
  }
}
