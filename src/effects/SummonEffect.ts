import type { Combatant } from "../beings/Combatant.js";
import type { SpiritAsh } from "../items/SpiritAsh.js";
import type { SpiritFactory } from "../factories/SpiritFactory.js";
import type { Effect } from "./Effect.js";
/** Materializes an allied Spirit onto the battlefield from a SpiritAsh. */
export class SummonEffect implements Effect {
  constructor(
    public readonly spiritAsh: SpiritAsh,
    public readonly factory: SpiritFactory,
  ) {}
  apply(actor: Combatant, _target: Combatant): void {
    const spirit = this.spiritAsh.materialize(this.factory);
    spirit.faction = actor.core.faction;
  }
}
