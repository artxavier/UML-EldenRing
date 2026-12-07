import type { StatusEffect } from "../status/StatusEffect.js";

/** Tracks buildup progress, proc state, and remaining duration for a single status effect on a being. */
export class EffectMeter {
  public readonly effect: StatusEffect;
  public currentBuildup: number = 0;
  public remainingTurns: number = 0;
  public get remainingDuration(): number {
    return this.remainingTurns;
  }
  public set remainingDuration(value: number) {
    this.remainingTurns = value;
  }
  /** True while the affliction's active duration is ticking after crossing buildupThreshold. */
  public isProcced: boolean = false;

  constructor(effect: StatusEffect) {
    this.effect = effect;
  }
}
