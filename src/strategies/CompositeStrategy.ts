import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import type { RandomGenerator } from "./RandomGenerator.js";
import type { WeightedOption } from "./WeightedOption.js";
import type { CombatStrategy } from "./CombatStrategy.js";
/** Composite strategy selecting among applicable WeightedOptions proportionally to their weights. */
export class CompositeStrategy implements CombatStrategy {
  constructor(
    public readonly options: readonly WeightedOption[],
    public readonly rng: RandomGenerator,
  ) {}
  selectAction(actor: Combatant, target: Combatant): CombatCommand {
    const applicable = this.options.filter((option) =>
      option.applies(actor, target),
    );
    if (applicable.length === 0) {
      throw new Error("No applicable combat strategy");
    }
    const totalWeight = applicable.reduce(
      (sum, option) => sum + option.weight,
      0,
    );
    let roll = this.rng.next() * totalWeight;
    for (const option of applicable) {
      roll -= option.weight;
      if (roll <= 0) {
        return option.strategy.selectAction(actor, target);
      }
    }
    return applicable[applicable.length - 1].strategy.selectAction(
      actor,
      target,
    );
  }
}
