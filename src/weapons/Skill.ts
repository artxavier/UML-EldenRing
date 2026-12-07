import type { StatusApplication } from "../status/StatusApplication.js";
import { ResourceCost } from "../core/ResourceCost.js";

/** Weapon art / Ash of War maneuver defining FP/stamina cost, damage multiplier, and status applications. */
export class Skill {
  constructor(
    public readonly name: string,
    public readonly damageMultiplier: number,
    public readonly cost: ResourceCost = new ResourceCost(),
    public readonly applications: readonly StatusApplication[] = [],
  ) {}
}
