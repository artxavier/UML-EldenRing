import type { MeleeWeaponCategory } from "../../enums/MeleeWeaponCategory.js";
import type { DamageType } from "../../enums/DamageType.js";
import type { ScalingProfile } from "../../weapons/ScalingProfile.js";
import type { ResourceCost } from "../../core/ResourceCost.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import type { TrackKind } from "../../enums/TrackKind.js";
import { HandEquipmentCatalogEntry } from "./HandEquipmentCatalogEntry.js";
import type { ItemCatalogEntryProps } from "./ItemCatalogEntry.js";

/** Catalog entry for a melee weapon. */
export class MeleeWeaponCatalogEntry extends HandEquipmentCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      baseUpgradeRuneCost: number;
      trackKind: TrackKind;
      category: MeleeWeaponCategory;
      damageType: DamageType;
      basePhysicalDamage: number;
      reach: number;
      canTwoHand: boolean;
      twoHandedStrengthMultiplier: number;
      scaling: ScalingProfile;
      baseCost: ResourceCost;
    },
  ) {
    super(props);
    this.category = props.category;
    this.damageType = props.damageType;
    this.basePhysicalDamage = props.basePhysicalDamage;
    this.reach = props.reach;
    this.canTwoHand = props.canTwoHand;
    this.twoHandedStrengthMultiplier = props.twoHandedStrengthMultiplier;
    this.scaling = props.scaling;
    this.baseCost = props.baseCost;
  }
  public readonly category: MeleeWeaponCategory;
  public readonly damageType: DamageType;
  public readonly basePhysicalDamage: number;
  public readonly reach: number;
  public readonly canTwoHand: boolean;
  public readonly twoHandedStrengthMultiplier: number;
  public readonly scaling: ScalingProfile;
  public readonly baseCost: ResourceCost;
}
