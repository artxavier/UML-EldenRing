import type { Item } from "../items/Item.js";
import { ItemStack } from "./ItemStack.js";

/** Organizes owned items by separating stackable consumables from unique equipment. */
export class Inventory {
  /** Grouped stacks for items with maxStack > 1. */
  public stacks: ItemStack[] = [];
  /** Individual entries for non-stackable items (maxStack <= 1). */
  public uniqueItems: Item[] = [];

  /** Adds or removes items across stacks or uniqueItems, validating sufficient stock on removal. */
  add(item: Item, quantity = 1): boolean {
    if (quantity <= 0) return false;

    if (item.maxStack <= 1) {
      for (let i = 0; i < quantity; i++) {
        this.uniqueItems.push(item);
      }
      return true;
    }

    let remaining = quantity;
    for (const stack of this.stacks) {
      if (stack.item.id === item.id && stack.quantity < item.maxStack) {
        const toAdd = Math.min(item.maxStack - stack.quantity, remaining);
        stack.quantity += toAdd;
        remaining -= toAdd;
        if (remaining === 0) return true;
      }
    }

    while (remaining > 0) {
      const toAdd = Math.min(item.maxStack, remaining);
      this.stacks.push(new ItemStack(item, toAdd));
      remaining -= toAdd;
    }

    return true;
  }

  /** Adds or removes items across stacks or uniqueItems, validating sufficient stock on removal. */
  remove(item: Item, quantity = 1): boolean {
    if (quantity <= 0 || !this.has(item, quantity)) return false;

    if (item.maxStack <= 1) {
      let removed = 0;
      for (
        let i = this.uniqueItems.length - 1;
        i >= 0 && removed < quantity;
        i--
      ) {
        if (this.uniqueItems[i].id === item.id) {
          this.uniqueItems.splice(i, 1);
          removed++;
        }
      }
      return true;
    }

    let remaining = quantity;
    for (let i = this.stacks.length - 1; i >= 0 && remaining > 0; i--) {
      const stack = this.stacks[i];
      if (stack.item.id !== item.id) continue;

      const toRemove = Math.min(stack.quantity, remaining);
      stack.quantity -= toRemove;
      remaining -= toRemove;

      if (stack.quantity === 0) {
        this.stacks.splice(i, 1);
      }
    }

    return true;
  }

  has(item: Item, quantity = 1): boolean {
    if (quantity <= 0) return true;

    if (item.maxStack <= 1) {
      return (
        this.uniqueItems.filter((entry) => entry.id === item.id).length >=
        quantity
      );
    }

    let total = 0;
    for (const stack of this.stacks) {
      if (stack.item.id === item.id) {
        total += stack.quantity;
        if (total >= quantity) return true;
      }
    }

    return false;
  }
}
