import type { Combatant } from "../beings/Combatant.js";
import type { DamageType } from "../enums/DamageType.js";
import type { StatusApplication } from "../status/StatusApplication.js";
import type { CombatCommand } from "./CombatCommand.js";
import { ActionResult } from "./ActionResult.js";
import { DamageEffect } from "../effects/DamageEffect.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import { ResourceCost } from "../core/ResourceCost.js";

/** Unleashes an area-of-effect draconic breath attack with elemental damage and status buildup. */
export class BreathAttackCommand implements CombatCommand {
  constructor(
    public readonly element: DamageType,
    private readonly baseDamage: number,
    private readonly areaRadius: number,
    public readonly applications: StatusApplication[] = [],
    public readonly cost: ResourceCost = new ResourceCost(0, 10),
  ) {}
  execute(actor: Combatant, target: Combatant): ActionResult {
    if (!actor.vitals.spendCost(this.cost)) {
      return new ActionResult([], this.cost);
    }
    const packet = new DamagePacket(
      new Map([[this.element, this.baseDamage]]),
      [...this.applications],
      Math.floor(this.areaRadius * 2),
    );
    return new ActionResult([new DamageEffect(packet)], this.cost);
  }
}
