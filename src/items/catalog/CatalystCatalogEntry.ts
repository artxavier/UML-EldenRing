import type { CatalystCategory } from "../../enums/CatalystCategory.js";
import type { ScalingProfile } from "../../weapons/ScalingProfile.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import type { TrackKind } from "../../enums/TrackKind.js";
import { HandEquipmentCatalogEntry } from "./HandEquipmentCatalogEntry.js";
import type { ItemCatalogEntryProps } from "./ItemCatalogEntry.js";

/** Catalog entry for a magic catalyst. */
export class CatalystCatalogEntry extends HandEquipmentCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      baseUpgradeRuneCost: number;
      trackKind: TrackKind;
      category: CatalystCategory;
      scaling: ScalingProfile;
    },
  ) {
    super(props);
    this.category = props.category;
    this.scaling = props.scaling;
  }
  public readonly category: CatalystCategory;
  public readonly scaling: ScalingProfile;
}
