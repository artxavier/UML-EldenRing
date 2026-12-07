import type { UpgradeCategory } from "../../enums/UpgradeCategory.js";
import type { TrackKind } from "../../enums/TrackKind.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";

/** Catalog entry for forge upgrade materials. */
export class UpgradeMaterialCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      category: UpgradeCategory;
      tier: number;
      isFinal: boolean;
      trackKind?: TrackKind;
    },
  ) {
    super(props);
    this.category = props.category;
    this.tier = props.tier;
    this.isFinal = props.isFinal;
    this.trackKind = props.trackKind;
  }
  public readonly category: UpgradeCategory;
  public readonly tier: number;
  public readonly isFinal: boolean;
  public readonly trackKind: TrackKind | undefined;
}
