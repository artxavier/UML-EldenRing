import type { Modifier } from "../../modifiers/Modifier.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";
/** Catalog entry for a talisman item. */
export class TalismanCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & { weight: number; modifier: Modifier },
  ) {
    super(props);
    this.weight = props.weight;
    this.modifier = props.modifier;
  }
  public readonly weight: number;
  public readonly modifier: Modifier;
}
