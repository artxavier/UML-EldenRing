import type { Attributes } from "../Attributes.js";
import type { CombatStrategy } from "../../strategies/CombatStrategy.js";
import type { Combatant } from "../Combatant.js";
import { FormDecorator } from "../FormDecorator.js";
import { CompositeStrategy } from "../../strategies/CompositeStrategy.js";
import { WeightedOption } from "../../strategies/WeightedOption.js";
import { SeededRandomGenerator } from "../../strategies/SeededRandomGenerator.js";
import type { Being } from "../Being.js";

/** FormDecorator ascending a combatant with a divine title, attribute multiplier, and extra moves. */
export class ApotheosisDecorator extends FormDecorator {
  constructor(
    wrapped: Combatant,
    core: Being,
    public readonly ascendedTitle: string,
    /** Factor applied to all effective attributes while in ascended form. */
    public readonly powerMultiplier: number,
    public readonly extraOptions: readonly WeightedOption[] = [],
  ) {
    super(wrapped, core);
  }
  override get name(): string {
    return this.ascendedTitle;
  }
  override get effectiveAttributes(): Attributes {
    const attributes = this.wrapped.effectiveAttributes.clone();
    attributes.vigor = Math.floor(attributes.vigor * this.powerMultiplier);
    attributes.mind = Math.floor(attributes.mind * this.powerMultiplier);
    attributes.endurance = Math.floor(
      attributes.endurance * this.powerMultiplier,
    );
    attributes.strength = Math.floor(
      attributes.strength * this.powerMultiplier,
    );
    attributes.dexterity = Math.floor(
      attributes.dexterity * this.powerMultiplier,
    );
    attributes.intelligence = Math.floor(
      attributes.intelligence * this.powerMultiplier,
    );
    attributes.faith = Math.floor(attributes.faith * this.powerMultiplier);
    attributes.arcane = Math.floor(attributes.arcane * this.powerMultiplier);
    return attributes;
  }
  override get combatStrategy(): CombatStrategy | undefined {
    if (!this.wrapped.combatStrategy) {
      return this.wrapped.combatStrategy;
    }
    const options = [
      new WeightedOption(1, this.wrapped.combatStrategy),
      ...this.extraOptions,
    ];
    return new CompositeStrategy(options, new SeededRandomGenerator(1));
  }
}
