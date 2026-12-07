import type { Combatant } from "../beings/Combatant.js";
import type { Effect } from "./Effect.js";
/** Restores a specified amount of HP and FP to a target Combatant. */
export class HealEffect implements Effect {
  constructor(
    public readonly hpAmount: number,
    public readonly fpAmount: number,
  ) {}
  apply(_actor: Combatant, target: Combatant): void {
    target.vitals.heal(this.hpAmount, this.fpAmount);
  }
}
