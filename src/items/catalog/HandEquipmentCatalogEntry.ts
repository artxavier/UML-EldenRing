import type { TrackKind } from "../../enums/TrackKind.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import { ItemCatalogEntry } from "./ItemCatalogEntry.js";

/** Shared catalog entry for upgradeable hand equipment. */
export abstract class HandEquipmentCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      baseUpgradeRuneCost: number;
      trackKind: TrackKind;
    },
  ) {
    super(props);
    this.baseUpgradeRuneCost = props.baseUpgradeRuneCost;
    this.trackKind = props.trackKind;
  }
  public readonly baseUpgradeRuneCost: number;
  public readonly trackKind: TrackKind;
}
import type { ItemCatalogEntryProps } from "./ItemCatalogEntry.js";
