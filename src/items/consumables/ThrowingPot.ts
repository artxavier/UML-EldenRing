import type { Combatant } from "../../beings/Combatant.js";
import type { Effect } from "../../effects/Effect.js";
import type { ItemProps } from "../Item.js";
import type { ResourceCost } from "../../core/ResourceCost.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import { CraftableContainer } from "./CraftableContainer.js";
import { DamageEffect } from "../../effects/DamageEffect.js";
import { DamagePacket } from "../../damage/DamagePacket.js";
import { DamageType } from "../../enums/DamageType.js";

/** Craftable container hurled to inflict elemental damage and status buildup. */
export class ThrowingPot extends CraftableContainer {
  constructor(
    props: ItemProps & {
      containerTier: string;
      maxCharges: number;
      cost: ResourceCost;
      applications?: StatusApplication[];
    },
  ) {
    super(props);
    this.containerTier = props.containerTier;
  }
  public readonly containerTier: string;
  protected produceEffects(actor: Combatant, _target: Combatant): Effect[] {
    if (!actor.core.vitals.spendCost(this.cost)) {
      return [];
    }
    const damage = 20 + actor.core.effectiveAttributes.faith * 2;
    return [
      new DamageEffect(
        new DamagePacket(
          new Map([[DamageType.FIRE, Math.floor(damage)]]),
          [...this.applications],
          10,
        ),
      ),
    ];
  }
}
