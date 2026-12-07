import type { Combatant } from "../../beings/Combatant.js";
import type { ItemProps } from "../Item.js";
import { Consumable } from "./Consumable.js";

/** Persistent consumable governed by rest-replenished charges or turn cooldowns. */
export abstract class ReusableConsumable extends Consumable {
  constructor(props: ItemProps) {
    super(props);
  }
  protected override canConsume(_actor: Combatant): boolean {
    if ("charges" in this) {
      return (this as unknown as { charges: number }).charges > 0;
    }
    return true;
  }
  protected override onConsumed(_actor: Combatant): void {
    if ("charges" in this) {
      const reusable = this as unknown as { charges: number };
      reusable.charges = Math.max(0, reusable.charges - 1);
    }
  }
}
