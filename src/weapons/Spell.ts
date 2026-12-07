import type { DamageType } from "../enums/DamageType.js";
import type { StatusApplication } from "../status/StatusApplication.js";
import { ResourceCost } from "../core/ResourceCost.js";

/** Abstract base class for memorized magic specifying FP cost, motion value, slot count, and damage type. */
export abstract class Spell {
  constructor(
    public readonly name: string,
    public readonly motionValue: number,
    public readonly slotsRequired: number,
    public readonly damageType: DamageType,
    public readonly cost: ResourceCost = new ResourceCost(),
    public readonly applications: readonly StatusApplication[] = [],
  ) {}
}
