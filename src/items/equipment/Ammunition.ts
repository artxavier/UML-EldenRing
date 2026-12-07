import type { AmmunitionCategory } from "../../enums/AmmunitionCategory.js";
import type { DamageType } from "../../enums/DamageType.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import type { ItemProps } from "../Item.js";
import { Equipment } from "./Equipment.js";

/** Consumable projectile (arrow or bolt) providing base damage and status buildup for RangedWeapons. */
export class Ammunition extends Equipment {
  public readonly baseDamage: number;
  category: AmmunitionCategory;
  public readonly damageType: DamageType;
  constructor(
    props: ItemProps & {
      weight?: number;
      applications?: StatusApplication[];
      baseDamage: number;
      category: AmmunitionCategory;
      damageType: DamageType;
    },
  ) {
    super(props);
    this.applications = props.applications ?? [];
    this.baseDamage = props.baseDamage;
    this.category = props.category;
    this.damageType = props.damageType;
  }
  public readonly applications: readonly StatusApplication[];
}
