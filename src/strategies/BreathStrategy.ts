import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import { BreathAttackCommand } from "../combat/BreathAttackCommand.js";
import { DamageType } from "../enums/DamageType.js";

/** Selects an elemental dragon breath attack for draconic combatants. */
export class BreathStrategy implements CombatStrategy {
  constructor() {}
  selectAction(actor: Combatant, target: Combatant): CombatCommand {
    const dragon = actor.core as Combatant & { element?: DamageType };
    return new BreathAttackCommand(dragon.element ?? DamageType.FIRE, 40, 8);
  }
}
