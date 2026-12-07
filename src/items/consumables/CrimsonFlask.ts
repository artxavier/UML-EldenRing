import type { Combatant } from "../../beings/Combatant.js";
import type { Effect } from "../../effects/Effect.js";
import { ItemKind } from "../../enums/ItemKind.js";
import { Flask } from "./Flask.js";
import { HealEffect } from "../../effects/HealEffect.js";

/** Sacred flask restoring HP scaled by its current potency multiplier. */
export class CrimsonFlask extends Flask {
  constructor(
    baseHealAmount: number,
    maxCharges: number = 4,
    potencyMultiplier: number = 1,
  ) {
    super({
      id: "crimson-flask",
      kind: ItemKind.FLASK,
      name: "Crimson Flask",
      description: "Restores HP",
      maxStack: 1,
      runeValue: 0,
      baseHealAmount,
      maxCharges,
      potencyMultiplier,
    });
    this.baseHealAmount = baseHealAmount;
  }
  public readonly baseHealAmount: number;
  protected produceEffects(_actor: Combatant, _target: Combatant): Effect[] {
    return [
      new HealEffect(
        Math.floor(this.baseHealAmount * this.potencyMultiplier),
        0,
      ),
    ];
  }
}
