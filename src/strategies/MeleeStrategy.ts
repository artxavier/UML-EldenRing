import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import type { Weapon } from "../weapons/Weapon.js";
import { MeleeWeapon } from "../weapons/MeleeWeapon.js";
import { RangedWeapon } from "../weapons/RangedWeapon.js";

/** Abstract base strategy providing helper access to the actor's equipped main-hand Weapon. */
export abstract class MeleeStrategy implements CombatStrategy {
  constructor() {}
  protected getArmedWeapon(actor: Combatant): Weapon {
    const weapon = actor.core.loadout.hands[0];
    if (weapon instanceof MeleeWeapon || weapon instanceof RangedWeapon) {
      return weapon;
    }
    throw new Error("No armed weapon in main hand");
  }
  abstract selectAction(actor: Combatant, target: Combatant): CombatCommand;
}
