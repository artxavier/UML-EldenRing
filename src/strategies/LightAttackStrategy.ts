import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import { MeleeStrategy } from "./MeleeStrategy.js";
import { WeaponAttackCommand } from "../combat/WeaponAttackCommand.js";
/** Selects fast, low-stamina light strikes using the equipped melee weapon. */
export class LightAttackStrategy extends MeleeStrategy {
  constructor(speedMultiplier: number = 1) {
    super();
    this.speedMultiplier = speedMultiplier;
  }
  speedMultiplier: number;
  selectAction(actor: Combatant, target: Combatant): CombatCommand {
    const weapon = this.getArmedWeapon(actor);
    return new WeaponAttackCommand(weapon, {
      speedMultiplier: this.speedMultiplier,
    });
  }
}
