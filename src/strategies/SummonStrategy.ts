import type { Combatant } from "../beings/Combatant.js";
import type { CombatCommand } from "../combat/CombatCommand.js";
import type { SpiritAsh } from "../items/SpiritAsh.js";
import type { CombatStrategy } from "./CombatStrategy.js";
import { SummonSpiritCommand } from "../combat/SummonSpiritCommand.js";
/** Selects spirit ash summoning when the actor holds the required bell and FP. */
export class SummonStrategy implements CombatStrategy {
  constructor(
    public spiritBellRequired: boolean,
    public readonly selects: SpiritAsh,
  ) {}
  selectAction(actor: Combatant, target: Combatant): CombatCommand {
    return new SummonSpiritCommand(this.selects);
  }
}
