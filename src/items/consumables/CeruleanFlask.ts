import type { Combatant } from "../../beings/Combatant.js";
import type { Effect } from "../../effects/Effect.js";
import { ItemKind } from "../../enums/ItemKind.js";
import { Flask } from "./Flask.js";
import { HealEffect } from "../../effects/HealEffect.js";

/** Sacred flask restoring FP scaled by its current potency multiplier. */
export class CeruleanFlask extends Flask {
  constructor(
    baseFpRestoreAmount: number,
    maxCharges: number = 4,
    potencyMultiplier: number = 1,
  ) {
    super({
      id: "cerulean-flask",
      kind: ItemKind.FLASK,
      name: "Cerulean Flask",
      description: "Restores FP",
      maxStack: 1,
      runeValue: 0,
      baseFpRestoreAmount,
      maxCharges,
      potencyMultiplier,
    });
    this.baseFpRestoreAmount = baseFpRestoreAmount;
  }
  public readonly baseFpRestoreAmount: number;
  protected produceEffects(_actor: Combatant, _target: Combatant): Effect[] {
    return [
      new HealEffect(
        0,
        Math.floor(this.baseFpRestoreAmount * this.potencyMultiplier),
      ),
    ];
  }
}
