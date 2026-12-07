import type { Combatant } from "../beings/Combatant.js";
import type { SpiritAsh } from "../items/SpiritAsh.js";
import type { CombatCommand } from "./CombatCommand.js";
import { ActionResult } from "./ActionResult.js";
import { SummonEffect } from "../effects/SummonEffect.js";
import { SpiritFactory } from "../factories/SpiritFactory.js";

/** Spends FP to invoke a SpiritAsh and produce a SummonEffect. */
export class SummonSpiritCommand implements CombatCommand {
  constructor(public readonly invokes: SpiritAsh) {}
  execute(actor: Combatant, target: Combatant): ActionResult {
    const cost = this.invokes.summonCost;
    if (!actor.vitals.spendCost(cost)) {
      return new ActionResult([], cost);
    }
    const spiritFactory = new SpiritFactory();
    return new ActionResult(
      [new SummonEffect(this.invokes, spiritFactory)],
      cost,
    );
  }
}
