import type { Combatant } from "../../beings/Combatant.js";
import type { Effect } from "../../effects/Effect.js";
import { Item, type ItemProps } from "../Item.js";

/** Abstract Template Method item validating consumption, producing Effects, and handling post-use depletion. */
export abstract class Consumable extends Item {
  constructor(props: ItemProps) {
    super(props);
  }
  /** Template Method validating canConsume(actor), generating Effects, and triggering onConsumed(actor). */
  use(actor: Combatant, target: Combatant): Effect[] {
    if (!this.canConsume(actor)) {
      return [];
    }
    const effects = this.produceEffects(actor, target);
    this.onConsumed(actor);
    return effects;
  }
  protected canConsume(actor: Combatant): boolean {
    return true;
  }
  protected abstract produceEffects(
    actor: Combatant,
    target: Combatant,
  ): Effect[];
  protected onConsumed(actor: Combatant): void {}
}