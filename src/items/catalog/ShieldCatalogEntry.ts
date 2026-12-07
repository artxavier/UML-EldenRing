import type { ShieldCategory } from "../../enums/ShieldCategory.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import type { TrackKind } from "../../enums/TrackKind.js";
import { HandEquipmentCatalogEntry } from "./HandEquipmentCatalogEntry.js";
import type { ItemCatalogEntryProps } from "./ItemCatalogEntry.js";

/** Catalog entry for a shield. */
export class ShieldCatalogEntry extends HandEquipmentCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      baseUpgradeRuneCost: number;
      trackKind: TrackKind;
      category: ShieldCategory;
      guardBoost: number;
    },
  ) {
    super(props);
    this.category = props.category;
    this.guardBoost = props.guardBoost;
  }
  public readonly category: ShieldCategory;
  public readonly guardBoost: number;
}
