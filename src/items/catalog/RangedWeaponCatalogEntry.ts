import type { RangedWeaponCategory } from "../../enums/RangedWeaponCategory.js";
import type { DamageType } from "../../enums/DamageType.js";
import type { ScalingProfile } from "../../weapons/ScalingProfile.js";
import type { ResourceCost } from "../../core/ResourceCost.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import type { TrackKind } from "../../enums/TrackKind.js";
import { HandEquipmentCatalogEntry } from "./HandEquipmentCatalogEntry.js";

/** Catalog entry for a ranged weapon. */
export class RangedWeaponCatalogEntry extends HandEquipmentCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      baseUpgradeRuneCost: number;
      trackKind: TrackKind;
      category: RangedWeaponCategory;
      damageType: DamageType;
      basePhysicalDamage: number;
      range: number;
      scaling: ScalingProfile;
      baseCost: ResourceCost;
    },
  ) {
    super(props);
    this.category = props.category;
    this.damageType = props.damageType;
    this.basePhysicalDamage = props.basePhysicalDamage;
    this.range = props.range;
    this.scaling = props.scaling;
    this.baseCost = props.baseCost;
  }
  public readonly category: RangedWeaponCategory;
  public readonly damageType: DamageType;
  public readonly basePhysicalDamage: number;
  public readonly range: number;
  public readonly scaling: ScalingProfile;
  public readonly baseCost: ResourceCost;
}
import type { ItemCatalogEntryProps } from "./ItemCatalogEntry.js";
