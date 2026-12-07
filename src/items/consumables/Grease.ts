import type { Combatant } from "../../beings/Combatant.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import type { Effect } from "../../effects/Effect.js";
import type { ItemProps } from "../Item.js";
import { Modifier } from "../../modifiers/Modifier.js";
import { ExpendableConsumable } from "./ExpendableConsumable.js";
import { Weapon } from "../../weapons/Weapon.js";

/** Consumable weapon coating granting temporary status buildup for a fixed number of turns. */
export class Grease extends ExpendableConsumable {
  constructor(
    props: ItemProps & {
      durationTurns: number;
      grantsStatus?: StatusApplication;
    },
  ) {
    super(props);
    this.durationTurns = props.durationTurns;
    this.grantsStatus = props.grantsStatus;
  }
  public readonly durationTurns: number;
  public readonly grantsStatus: StatusApplication | undefined;
  protected override produceEffects(
    actor: Combatant,
    _target: Combatant,
  ): Effect[] {
    const weapon = actor.core.loadout.hands[0];
    if (!(weapon instanceof Weapon) || !this.grantsStatus) {
      return [];
    }
    weapon.applications.push(this.grantsStatus);
    actor.core.activeModifiers.push(
      new Modifier(
        `Grease ${this.grantsStatus.effect.name}`,
        new Map(),
        new Map(),
        this.durationTurns,
      ),
    );
    return [];
  }
}
