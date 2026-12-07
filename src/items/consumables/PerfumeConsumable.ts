import type { Combatant } from "../../beings/Combatant.js";
import type { Effect } from "../../effects/Effect.js";
import type { ItemProps } from "../Item.js";
import type { ResourceCost } from "../../core/ResourceCost.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import { CraftableContainer } from "./CraftableContainer.js";
import { DamageEffect } from "../../effects/DamageEffect.js";
import { HealEffect } from "../../effects/HealEffect.js";
import { DamagePacket } from "../../damage/DamagePacket.js";
import { DamageType } from "../../enums/DamageType.js";

/** Craftable aromatic bottle releasing area-of-effect buffs or damage. */
export class PerfumeConsumable extends CraftableContainer {
  constructor(
    props: ItemProps & {
      areaRadius: number;
      maxCharges: number;
      cost: ResourceCost;
      applications?: StatusApplication[];
    },
  ) {
    super(props);
    this.areaRadius = props.areaRadius;
  }
  public readonly areaRadius: number;
  protected produceEffects(actor: Combatant, _target: Combatant): Effect[] {
    if (!actor.core.vitals.spendCost(this.cost)) {
      return [];
    }
    if (this.applications.length > 0) {
      const damage = Math.max(1, Math.floor(this.areaRadius * 2));
      return [
        new DamageEffect(
          new DamagePacket(
            new Map([[DamageType.MAGIC, damage]]),
            [...this.applications],
            0,
          ),
        ),
      ];
    }
    return [new HealEffect(Math.floor(this.areaRadius), 0)];
  }
}
