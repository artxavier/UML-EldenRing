import type { KeyItemCategory } from "../../enums/KeyItemCategory.js";
import type { Modifier } from "../../modifiers/Modifier.js";
import type { Unlockable } from "../../items/unlocks/Unlockable.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";
/** Catalog entry for a progression key item. */
export class KeyItemCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      category: KeyItemCategory;
      runeYield: number;
      isRestored: boolean;
      modifier?: Modifier;
      unlocks?: Unlockable[];
    },
  ) {
    super(props);
    this.category = props.category;
    this.runeYield = props.runeYield;
    this.isRestored = props.isRestored;
    this.modifier = props.modifier;
    this.unlocks = props.unlocks ?? [];
  }
  public readonly category: KeyItemCategory;
  public readonly runeYield: number;
  public readonly isRestored: boolean;
  public readonly modifier: Modifier | undefined;
  public readonly unlocks: Unlockable[];
}
