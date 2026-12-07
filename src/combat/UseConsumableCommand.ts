import type { Combatant } from "../beings/Combatant.js";
import type { Consumable } from "../items/consumables/Consumable.js";
import type { Being } from "../beings/Being.js";
import type { CombatCommand } from "./CombatCommand.js";
import { ActionResult } from "./ActionResult.js";
import { ResourceCost } from "../core/ResourceCost.js";

/** Triggers a Consumable item on a designated target and wraps its effects into an ActionResult. */
export class UseConsumableCommand implements CombatCommand {
  constructor(
    public readonly uses: Consumable,
    public readonly targets: Being,
  ) {}
  execute(actor: Combatant, target: Combatant): ActionResult {
    const effects = this.uses.use(actor, this.targets);
    return new ActionResult(effects, new ResourceCost(0, 0));
  }
}
