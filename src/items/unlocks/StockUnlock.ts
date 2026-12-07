import type { Being } from "../../beings/Being.js";
import type { Unlockable } from "./Unlockable.js";
/** Unlocks a new purchasable item ID in merchant inventories. */
export class StockUnlock implements Unlockable {
  constructor(public readonly itemId: string) {}
  unlockFor(bearer: Being): void {
    if (!bearer.unlockedStock.includes(this.itemId)) {
      bearer.unlockedStock.push(this.itemId);
    }
  }
}
