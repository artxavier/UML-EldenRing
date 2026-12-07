import type { Effect } from "../effects/Effect.js";
import type { ResourceCost } from "../core/ResourceCost.js";

/** Immutable output of a CombatCommand containing generated Effects and actual ResourceCost spent. */
export class ActionResult {
  constructor(
    public readonly effects: readonly Effect[],
    public readonly cost: ResourceCost,
  ) {}
}
