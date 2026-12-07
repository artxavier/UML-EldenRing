import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import { MeleeStrategy } from "./MeleeStrategy.js";
import { WeaponAttackCommand } from "../combat/WeaponAttackCommand.js";
/** Selects charged heavy strikes dealing increased damage and poise break. */
export class HeavyAttackStrategy extends MeleeStrategy {
  constructor(chargeMultiplier: number = 1, poiseDamage: number = 10) {
    super();
    this.chargeMultiplier = chargeMultiplier;
    this.poiseDamage = poiseDamage;
  }
  chargeMultiplier: number;
  poiseDamage: number;
  selectAction(actor: Combatant, target: Combatant): CombatCommand {
    const weapon = this.getArmedWeapon(actor);
    return new WeaponAttackCommand(weapon, {
      chargeMultiplier: this.chargeMultiplier,
      poiseDamage: this.poiseDamage,
    });
  }
}
