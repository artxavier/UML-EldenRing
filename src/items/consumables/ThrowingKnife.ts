import type { Combatant } from "../../beings/Combatant.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import type { Effect } from "../../effects/Effect.js";
import type { ItemProps } from "../Item.js";
import { ExpendableConsumable } from "./ExpendableConsumable.js";
import { DamageEffect } from "../../effects/DamageEffect.js";
import { DamagePacket } from "../../damage/DamagePacket.js";
import { DamageType } from "../../enums/DamageType.js";

/** Expendable ranged projectile dealing attribute-scaled physical damage and status buildup. */
export class ThrowingKnife extends ExpendableConsumable {
  constructor(
    props: ItemProps & {
      scalingFactor: number;
      applications?: StatusApplication[];
    },
  ) {
    super(props);
    this.scalingFactor = props.scalingFactor;
    this.applications = props.applications ?? [];
  }
  public readonly scalingFactor: number;
  public readonly applications: readonly StatusApplication[];
  protected produceEffects(actor: Combatant, target: Combatant): Effect[] {
    const attributes = actor.core.effectiveAttributes;
    const damage = Math.floor(
      this.scalingFactor * (attributes.strength + attributes.dexterity),
    );
    return [
      new DamageEffect(
        new DamagePacket(
          new Map([[DamageType.PIERCE, damage]]),
          [...this.applications],
          5,
        ),
      ),
    ];
  }
}
