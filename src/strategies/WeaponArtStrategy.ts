import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import { MeleeStrategy } from "./MeleeStrategy.js";
import { AshOfWarCommand } from "../combat/AshOfWarCommand.js";
/** Selects the equipped weapon's Ash of War Skill when FP permits. */
export class WeaponArtStrategy extends MeleeStrategy {
  constructor() {
    super();
  }
  selectAction(actor: Combatant, target: Combatant): CombatCommand {
    const weapon = this.getArmedWeapon(actor);
    if (!weapon.equips) {
      throw new Error("The armed weapon has no equipped Ash of War");
    }
    return new AshOfWarCommand(weapon.equips, weapon);
  }
}
