import type { Combatant } from "../beings/Combatant.js";
import type { CombatStrategy } from "./CombatStrategy.js";
/** Pairs a CombatStrategy with a selection weight and a contextual applicability predicate. */
export class WeightedOption {
  constructor(
    public readonly weight: number,
    public readonly strategy: CombatStrategy,
  ) {}
  /** Returns true when weight > 0 and the wrapped strategy can execute in the current state. */
  applies(actor: Combatant, target: Combatant): boolean {
    return this.weight > 0 && this.strategy !== undefined;
  }
}
