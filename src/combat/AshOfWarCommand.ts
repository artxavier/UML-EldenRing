import type { Combatant } from "../beings/Combatant.js";
import type { Skill } from "../weapons/Skill.js";
import type { DamageSource } from "../weapons/DamageSource.js";
import type { CombatCommand } from "./CombatCommand.js";
import { ActionResult } from "./ActionResult.js";
import { DamageEffect } from "../effects/DamageEffect.js";
import { DamagePacket } from "../damage/DamagePacket.js";

/** Executes an equipped weapon Skill, amplifying weapon damage and applying skill status effects. */
export class AshOfWarCommand implements CombatCommand {
  constructor(
    public readonly executes: Skill,
    public readonly amplifies: DamageSource,
  ) {}
  execute(actor: Combatant, target: Combatant): ActionResult {
    if (!actor.vitals.spendCost(this.executes.cost)) {
      return new ActionResult([], this.executes.cost);
    }
    const packet = this.amplifies.calculateDamage(actor.effectiveAttributes);
    const amplified = new DamagePacket(
      new Map(
        [...packet.damages].map(([type, damage]) => [
          type,
          Math.floor(damage * this.executes.damageMultiplier),
        ]),
      ),
      [...packet.statusApplications, ...this.executes.applications],
      packet.poiseDamage,
      packet.godSlaying,
    );
    return new ActionResult([new DamageEffect(amplified)], this.executes.cost);
  }
}
