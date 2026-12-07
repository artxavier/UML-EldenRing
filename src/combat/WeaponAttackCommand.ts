import type { Combatant } from "../beings/Combatant.js";
import type { DamageSource } from "../weapons/DamageSource.js";
import type { CombatCommand } from "./CombatCommand.js";
import { ActionResult } from "./ActionResult.js";
import { DamageEffect } from "../effects/DamageEffect.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import { ResourceCost } from "../core/ResourceCost.js";

/** Executes a melee weapon strike applying motion, charge, stamina, and poise multipliers. */
export class WeaponAttackCommand implements CombatCommand {
  constructor(
    public readonly reads: DamageSource,
    options: {
      motionValue?: number;
      staminaMultiplier?: number;
      speedMultiplier?: number;
      chargeMultiplier?: number;
      poiseDamage?: number;
    } = {},
  ) {
    this.motionValue = options.motionValue ?? 1;
    this.staminaMultiplier = options.staminaMultiplier ?? 1;
    this.speedMultiplier = options.speedMultiplier ?? 1;
    this.chargeMultiplier = options.chargeMultiplier ?? 1;
    this.poiseDamage = options.poiseDamage ?? 10;
  }
  private readonly motionValue: number;
  private readonly staminaMultiplier: number;
  private readonly speedMultiplier: number;
  private readonly chargeMultiplier: number;
  private readonly poiseDamage: number;
  execute(actor: Combatant, target: Combatant): ActionResult {
    const cost = new ResourceCost(Math.floor(5 * this.staminaMultiplier), 0);
    if (!actor.vitals.spendCost(cost)) {
      return new ActionResult([], cost);
    }
    const packet = this.reads.calculateDamage(actor.effectiveAttributes);
    const damages = new Map(
      [...packet.damages].map(([type, damage]) => [
        type,
        Math.floor(
          damage *
            this.motionValue *
            this.speedMultiplier *
            this.chargeMultiplier,
        ),
      ]),
    );
    const scaledPacket = new DamagePacket(
      damages,
      [...packet.statusApplications],
      Math.floor(this.poiseDamage * this.chargeMultiplier),
      packet.godSlaying,
    );
    return new ActionResult([new DamageEffect(scaledPacket)], cost);
  }
}
