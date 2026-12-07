import type { DamageType } from "../enums/DamageType.js";
import { ResourceCost } from "../core/ResourceCost.js";
import type { StatusApplication } from "../status/StatusApplication.js";
import { Spell } from "./Spell.js";

/** Faith-based prayer or dragon communion spell channeled through a sacred seal catalyst. */
export class Incantation extends Spell {
  tradition: string;
  constructor(
    name: string,
    motionValue: number,
    slotsRequired: number,
    damageType: DamageType,
    cost: ResourceCost = new ResourceCost(),
    applications: StatusApplication[] = [],
    tradition: string = "",
  ) {
    super(name, motionValue, slotsRequired, damageType, cost, applications);
    this.tradition = tradition;
  }
}
