import type { Being } from "../beings/Being.js";

/** Defines the base contract for a status affliction with buildup thresholds and proc/tick hooks. */
export abstract class StatusEffect {
  constructor(
    public readonly name: string,
    /** Cumulative buildup points required to trigger onProc. */
    public readonly buildupThreshold: number,
    /** Number of turns the effect persists after proccing (0 = instantaneous). */
    public readonly defaultDuration: number,
  ) {}
  /** Returns whether the target lineage is susceptible to this affliction. */
  canAffect(target: Being): boolean {
    return true;
  }
  abstract onProc(target: Being): void;
  onTick(target: Being): void {}
}
