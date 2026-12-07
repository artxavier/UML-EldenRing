import type { Combatant } from "../../beings/Combatant.js";
import type { Effect } from "../../effects/Effect.js";
import type { ResourceCost } from "../../core/ResourceCost.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import type { ItemProps } from "../Item.js";
import { DamageEffect } from "../../effects/DamageEffect.js";
import { DamagePacket } from "../../damage/DamagePacket.js";
import { DamageType } from "../../enums/DamageType.js";
import { ReusableConsumable } from "./ReusableConsumable.js";

/** Reusable magical or omen tool activated via FP/stamina cost and turn cooldown. */
export class ReusableTool extends ReusableConsumable {
  constructor(props: ItemProps & {
    cooldownTurns: number;
    cost: ResourceCost;
    baseDamage?: number;
    damageType?: DamageType;
    applications?: readonly StatusApplication[];
  }) {
    super(props);
    this.cooldownTurns = props.cooldownTurns;
    this.cost = props.cost;
    this.baseDamage = props.baseDamage ?? 40;
    this.damageType = props.damageType ?? DamageType.HOLY;
    this.applications = props.applications ? [...props.applications] : [];
  }
  public readonly cooldownTurns: number;
  public readonly cost: ResourceCost;
  public readonly baseDamage: number;
  public readonly damageType: DamageType;
  public readonly applications: readonly StatusApplication[];
  remainingCooldown: number = 0;
  protected override canConsume(actor: Combatant): boolean {
    return (
      this.remainingCooldown <= 0 &&
      actor.core.vitals.currentStamina >= this.cost.stamina &&
      actor.core.vitals.currentFp >= this.cost.fp
    );
  }
  protected override onConsumed(actor: Combatant): void {
    actor.core.vitals.spendCost(this.cost);
    this.remainingCooldown = this.cooldownTurns;
  }
  protected override produceEffects(
    actor: Combatant,
    _target: Combatant,
  ): Effect[] {
    const { faith, arcane } = actor.core.effectiveAttributes;
    const damage = Math.floor(
      this.baseDamage * (1 + (faith + arcane) / 198),
    );
    const packet = new DamagePacket(
      new Map([[this.damageType, damage]]),
      [...this.applications],
      8,
    );
    return [new DamageEffect(packet)];
  }
}
