import type { Attributes } from "../beings/Attributes.js";
import { AttributeName } from "../enums/AttributeName.js";
import { Grade } from "../enums/Grade.js";

type NumericAttributeKey = Exclude<keyof Attributes, "clone">;

const GRADE_MULTIPLIERS: Record<Grade, number> = {
  [Grade.S]: 1.75,
  [Grade.A]: 1.4,
  [Grade.B]: 1.1,
  [Grade.C]: 0.85,
  [Grade.D]: 0.6,
  [Grade.E]: 0.35,
};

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

/** Computes attribute-based bonus damage from letter grades (S through E) and current stats. */
export class ScalingProfile {
  constructor(public readonly grades: ReadonlyMap<AttributeName, Grade>) {}

  /** Sums baseDamage * gradeMultiplier * (stat / 99) across all scaled attributes. */
  calculateBonus(baseDamage: number, stats: Attributes): number {
    let totalBonus = 0;

    this.grades.forEach((grade: Grade, attributeName: AttributeName) => {
      const key = ATTRIBUTE_KEYS[attributeName];
      const attributeValue: number = stats[key];
      totalBonus +=
        baseDamage * GRADE_MULTIPLIERS[grade] * (attributeValue / 99);
    });

    return Math.floor(totalBonus);
  }
}
