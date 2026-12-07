import type { Attributes } from "../beings/Attributes.js";
import { AttributeName } from "../enums/AttributeName.js";

type NumericAttributeKey = Exclude<keyof Attributes, "clone">;

const ATTRIBUTE_KEYS: Record<AttributeName, NumericAttributeKey> = {
  [AttributeName.VIGOR]: "vigor",
  [AttributeName.MIND]: "mind",
  [AttributeName.ENDURANCE]: "endurance",
  [AttributeName.STRENGTH]: "strength",
  [AttributeName.DEXTERITY]: "dexterity",
  [AttributeName.INTELLIGENCE]: "intelligence",
  [AttributeName.FAITH]: "faith",
  [AttributeName.ARCANE]: "arcane",
};

/** Encapsulates temporary or passive additive and multiplicative bonuses applied to Attributes. */
export class Modifier {
  constructor(
    public readonly name: string,
    public readonly additive: ReadonlyMap<AttributeName, number>,
    public readonly multiplicative: ReadonlyMap<AttributeName, number>,
    /** Remaining active turns for temporary buffs; undefined indicates a permanent passive modifier. */
    public remainingTurns: number | undefined = undefined,
  ) {}

  /** Clones attributes, applies additive offsets first, then floors multiplicative factors. */
  modify(attributes: Attributes): Attributes {
    const result = attributes.clone();

    this.additive.forEach((value, attr) => {
      const key = ATTRIBUTE_KEYS[attr];
      result[key] += value;
    });

    this.multiplicative.forEach((factor, attr) => {
      const key = ATTRIBUTE_KEYS[attr];
      result[key] = Math.floor(result[key] * factor);
    });

    return result;
  }
}
