import type { CraftingMaterialKind } from "../../enums/CraftingMaterialKind.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";

/** Catalog entry for a crafting material. */
export class CraftingMaterialCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      materialKind: CraftingMaterialKind;
      rarityTier: number;
    },
  ) {
    super(props);
    this.materialKind = props.materialKind;
    this.rarityTier = props.rarityTier;
  }
  public readonly materialKind: CraftingMaterialKind;
  public readonly rarityTier: number;
}
