import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import { RangedWeapon } from "../weapons/RangedWeapon.js";
import { RangedAttackCommand } from "../combat/RangedAttackCommand.js";
/** Selects ranged attacks using an equipped RangedWeapon and available Ammunition. */
export class RangedStrategy implements CombatStrategy {
  constructor(aimPrecision: number = 1) {
    this.aimPrecision = aimPrecision;
  }
  aimPrecision: number;
  selectAction(actor: Combatant, target: Combatant): CombatCommand {
    const weapon = actor.core.loadout.hands.find(
      (item) => item instanceof RangedWeapon,
    );
    const ammunition = actor.core.loadout.ammunition[0];
    if (!weapon || !ammunition) {
      throw new Error("Ranged weapon or ammunition unavailable");
    }
    return new RangedAttackCommand(weapon, ammunition, {
      aimPrecision: this.aimPrecision,
    });
  }
}
