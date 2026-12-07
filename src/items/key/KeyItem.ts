import type { KeyItemCategory } from "../../enums/KeyItemCategory.js";
import type { Modifier } from "../../modifiers/Modifier.js";
import type { Unlockable } from "../unlocks/Unlockable.js";
import type { ItemProps } from "../Item.js";
import { Item } from "../Item.js";

/** Progression or lore item carrying Great Rune modifiers, rune yields, or Unlockables. */
export class KeyItem extends Item {
  constructor(
    props: ItemProps & {
      category: KeyItemCategory;
      runeYield?: number;
      isRestored?: boolean;
      modifier?: Modifier;
      unlocks?: Unlockable[];
    },
  ) {
    super(props);
    this.category = props.category;
    this.runeYield = props.runeYield ?? 0;
    this.isRestored = props.isRestored ?? false;
    this.modifier = props.modifier;
    this.greatRuneModifier = props.modifier;
    this.unlocks = props.unlocks ?? [];
  }
  category: KeyItemCategory;
  public readonly runeYield: number;
  isRestored: boolean;
  public readonly modifier: Modifier | undefined;
  public readonly greatRuneModifier: Modifier | undefined;
  public readonly unlocks: readonly Unlockable[];
}
