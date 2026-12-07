import type { Combatant } from "../../beings/Combatant.js";
import type { ItemProps } from "../Item.js";
import { Consumable } from "./Consumable.js";

/** Single-use consumable removed from inventory upon activation. */
export abstract class ExpendableConsumable extends Consumable {
  constructor(props: ItemProps) {
    super(props);
  }
  protected override canConsume(actor: Combatant): boolean {
    return actor.core.inventory.has(this, 1);
  }
  protected override onConsumed(actor: Combatant): void {
    actor.core.inventory.remove(this, 1);
  }
}
