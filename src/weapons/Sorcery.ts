import type { DamageType } from "../enums/DamageType.js";
import { ResourceCost } from "../core/ResourceCost.js";
import type { StatusApplication } from "../status/StatusApplication.js";
import { Spell } from "./Spell.js";

/** Glintstone or gravity magic spell channeled through a staff catalyst. */
export class Sorcery extends Spell {
  school: string;
  constructor(
    name: string,
    motionValue: number,
    slotsRequired: number,
    damageType: DamageType,
    cost: ResourceCost = new ResourceCost(),
    applications: StatusApplication[] = [],
    school: string = "",
  ) {
    super(name, motionValue, slotsRequired, damageType, cost, applications);
    this.school = school;
  }
}
