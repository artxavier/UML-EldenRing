import type { Combatant } from "../../beings/Combatant.js";
import type { Effect } from "../../effects/Effect.js";
import type { ItemProps } from "../Item.js";
import { Modifier } from "../../modifiers/Modifier.js";
import { ExpendableConsumable } from "./ExpendableConsumable.js";

/** Consumable delicacy granting a timed defensive or stat Modifier. */
export class CuredMeatAndLiver extends ExpendableConsumable {
  constructor(
    props: ItemProps & {
      durationTurns: number;
      modifier: Modifier;
    },
  ) {
    super(props);
    this.durationTurns = props.durationTurns;
    this.modifier = props.modifier;
  }
  public readonly durationTurns: number;
  public readonly modifier: Modifier;
  protected produceEffects(_actor: Combatant, target: Combatant): Effect[] {
    target.core.activeModifiers.push(
      new Modifier(
        this.modifier.name,
        this.modifier.additive,
        this.modifier.multiplicative,
        this.durationTurns,
      ),
    );
    return [];
  }
}
