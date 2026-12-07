import type { AmmunitionCategory } from "../../enums/AmmunitionCategory.js";
import type { DamageType } from "../../enums/DamageType.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";
/** Catalog entry for ammunition projectiles. */
export class AmmunitionCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      category: AmmunitionCategory;
      baseDamage: number;
      damageType: DamageType;
      applications?: StatusApplication[];
    },
  ) {
    super(props);
    this.category = props.category;
    this.baseDamage = props.baseDamage;
    this.damageType = props.damageType;
    this.applications = props.applications ?? [];
  }
  public readonly category: AmmunitionCategory;
  public readonly baseDamage: number;
  public readonly damageType: DamageType;
  public readonly applications: StatusApplication[];
}
