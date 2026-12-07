import type { Item } from "../items/Item.js";

/** Represents a stack of identical items along with its current quantity in inventory. */
export class ItemStack {
  constructor(
    public readonly item: Item,
    public quantity = 1,
  ) {}
}
