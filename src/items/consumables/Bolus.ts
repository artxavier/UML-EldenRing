import type { Combatant } from "../../beings/Combatant.js";
import type { StatusEffect } from "../../status/StatusEffect.js";
import type { Effect } from "../../effects/Effect.js";
import type { ItemProps } from "../Item.js";
import { ExpendableConsumable } from "./ExpendableConsumable.js";

/** Medicinal consumable curing specific StatusEffects from the target's StatusTracker. */
export class Bolus extends ExpendableConsumable {
  constructor(props: ItemProps & { cures?: StatusEffect[] }) {
    super(props);
    this.cures = props.cures ?? [];
  }
  public readonly cures: readonly StatusEffect[];
  protected produceEffects(_actor: Combatant, target: Combatant): Effect[] {
    for (const effect of this.cures) {
      target.core.statuses.cure(effect);
    }
    return [];
  }
}
