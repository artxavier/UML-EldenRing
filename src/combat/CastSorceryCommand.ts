import type { Combatant } from "../beings/Combatant.js";
import type { Sorcery } from "../weapons/Sorcery.js";
import type { Catalyst } from "../weapons/Catalyst.js";
import type { CombatCommand } from "./CombatCommand.js";
import { ActionResult } from "./ActionResult.js";
import { DamageEffect } from "../effects/DamageEffect.js";
import { DamagePacket } from "../damage/DamagePacket.js";

/** Channels a memorized Sorcery through an equipped Catalyst to inflict magic damage. */
export class CastSorceryCommand implements CombatCommand {
  constructor(
    public readonly casts: Sorcery,
    public readonly channels: Catalyst,
  ) {}
  execute(actor: Combatant, target: Combatant): ActionResult {
    if (!actor.vitals.spendCost(this.casts.cost)) {
      return new ActionResult([], this.casts.cost);
    }
    const scaling = actor.effectiveAttributes.intelligence;
    const damage = Math.floor(this.casts.motionValue * (1 + scaling / 100));
    const packet = new DamagePacket(
      new Map([[this.casts.damageType, damage]]),
      [...this.casts.applications],
      10,
    );
    return new ActionResult([new DamageEffect(packet)], this.casts.cost);
  }
}
