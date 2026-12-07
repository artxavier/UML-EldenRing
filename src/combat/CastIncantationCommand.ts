import type { Combatant } from "../beings/Combatant.js";
import type { Incantation } from "../weapons/Incantation.js";
import type { Catalyst } from "../weapons/Catalyst.js";
import type { CombatCommand } from "./CombatCommand.js";
import { ActionResult } from "./ActionResult.js";
import { DamageEffect } from "../effects/DamageEffect.js";
import { DamagePacket } from "../damage/DamagePacket.js";

/** Channels a memorized Incantation through an equipped Catalyst to inflict elemental or holy damage. */
export class CastIncantationCommand implements CombatCommand {
  constructor(
    public readonly casts: Incantation,
    public readonly channels: Catalyst,
  ) {}
  execute(actor: Combatant, target: Combatant): ActionResult {
    if (!actor.vitals.spendCost(this.casts.cost)) {
      return new ActionResult([], this.casts.cost);
    }
    const scaling = actor.effectiveAttributes.faith;
    const damage = Math.floor(this.casts.motionValue * (1 + scaling / 100));
    const packet = new DamagePacket(
      new Map([[this.casts.damageType, damage]]),
      [...this.casts.applications],
      10,
    );
    return new ActionResult([new DamageEffect(packet)], this.casts.cost);
  }
}
