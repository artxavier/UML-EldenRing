import type { Attributes } from "./Attributes.js";
import type { WeightedOption } from "../strategies/WeightedOption.js";

/** Blueprint defining base stats, max HP, and weighted combat options for a summonable Spirit. */
export class SpiritTemplate {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly maxHp: number,
    public readonly baseAttributes: Attributes,
    public readonly options: readonly WeightedOption[] = [],
  ) {}
  /** Alias for the weighted combat options used by this Spirit blueprint. */
  get strategyOptions(): readonly WeightedOption[] {
    return this.options;
  }
}
