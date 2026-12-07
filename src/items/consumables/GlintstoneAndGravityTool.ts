import type { Combatant } from "../../beings/Combatant.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import type { ResourceCost } from "../../core/ResourceCost.js";
import type { Effect } from "../../effects/Effect.js";
import type { ItemProps } from "../Item.js";
import { ExpendableConsumable } from "./ExpendableConsumable.js";
import { DamageEffect } from "../../effects/DamageEffect.js";
import { DamagePacket } from "../../damage/DamagePacket.js";
import { DamageType } from "../../enums/DamageType.js";

/** Expendable magical scrap releasing multiple damage projectiles at an FP cost. */
export class GlintstoneAndGravityTool extends ExpendableConsumable {
  constructor(
    props: ItemProps & {
      projectileCount: number;
      cost: ResourceCost;
      applications?: StatusApplication[];
    },
  ) {
    super(props);
    this.projectileCount = props.projectileCount;
    this.cost = props.cost;
    this.applications = props.applications ?? [];
  }
  public readonly projectileCount: number;
  public readonly cost: ResourceCost;
  public readonly applications: StatusApplication[];
  protected produceEffects(actor: Combatant, _target: Combatant): Effect[] {
    if (!actor.core.vitals.spendCost(this.cost)) {
      return [];
    }
    const intelligence = actor.core.effectiveAttributes.intelligence;
    const damage = Math.floor(this.projectileCount * (10 + intelligence * 0.5));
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
}
