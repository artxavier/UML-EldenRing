import type { Modifier } from "../../modifiers/Modifier.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";

/** Catalog entry for a crystal tear. */
export class CrystalTearCatalogEntry extends ItemCatalogEntry {
  constructor(props: ItemCatalogEntryProps & { modifier: Modifier }) {
    super(props);
    this.modifier = props.modifier;
  }
  public readonly modifier: Modifier;
}
