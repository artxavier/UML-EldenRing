import type { Combatant } from "../beings/Combatant.js";
import type { RangedWeapon } from "../weapons/RangedWeapon.js";
import type { Ammunition } from "../items/equipment/Ammunition.js";
import type { CombatCommand } from "./CombatCommand.js";
import { ActionResult } from "./ActionResult.js";
import { DamageEffect } from "../effects/DamageEffect.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import { ResourceCost } from "../core/ResourceCost.js";

/** Fires a RangedWeapon consuming Ammunition and applying headshot multipliers based on aim precision. */
export class RangedAttackCommand implements CombatCommand {
  constructor(
    public readonly fires: RangedWeapon,
    public readonly consumes: Ammunition,
    options: { headshotMultiplier?: number; aimPrecision?: number } = {},
  ) {
    this.headshotMultiplier = options.headshotMultiplier ?? 1;
    this.aimPrecision = options.aimPrecision ?? 1;
  }
  private readonly headshotMultiplier: number;
  /** Probability in [0, 1] of landing a critical headshot multiplied by headshotMultiplier. */
  private readonly aimPrecision: number;
  execute(actor: Combatant, target: Combatant): ActionResult {
    const cost = new ResourceCost(3, 0);
    if (
      !actor.vitals.spendCost(cost) ||
      !actor.core.inventory.remove(this.consumes, 1)
    ) {
      return new ActionResult([], cost);
    }
    const base = this.fires.calculateDamage(actor.effectiveAttributes);
    const damage = this.consumes.baseDamage + base.totalDamage;
    const packet = new DamagePacket(
      new Map([
        [
          this.consumes.damageType,
          Math.floor(damage * this.headshotMultiplier * this.aimPrecision),
        ],
      ]),
      [...this.consumes.applications],
      5,
      base.godSlaying,
    );
    return new ActionResult([new DamageEffect(packet)], cost);
  }
}
