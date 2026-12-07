import type { Being } from "../beings/Being.js";
import type { StatusApplication } from "../status/StatusApplication.js";
import type { StatusEffect } from "../status/StatusEffect.js";
import { EffectMeter } from "./EffectMeter.js";

/** Manages all active status meters on a being, processing buildup, cures, and per-turn ticks. */
export class StatusTracker {
  private readonly meters: Map<string, EffectMeter> = new Map();

  /** Accumulates status buildup and triggers onProc once buildupThreshold is reached. */
  applyBuildup(application: StatusApplication, target: Being): void {
    const effect = application.effect;
    if (!effect.canAffect(target) || application.buildupAmount <= 0) {
      return;
    }

    let meter = this.meters.get(effect.name);
    if (!meter) {
      meter = new EffectMeter(effect);
      this.meters.set(effect.name, meter);
    }

    // Ignore additional buildup while the affliction is already active
    if (meter.isProcced) {
      return;
    }

    meter.currentBuildup += application.buildupAmount;

    if (meter.currentBuildup >= effect.buildupThreshold) {
      meter.currentBuildup = 0;
      if (effect.defaultDuration > 0) {
        meter.isProcced = true;
        meter.remainingTurns = effect.defaultDuration;
      }
      effect.onProc(target);
    }
  }

  /** Resets buildup, active proc state, and remaining turns for the specified status effect. */
  cure(effect: StatusEffect): void {
    const meter = this.meters.get(effect.name);
    if (!meter) {
      return;
    }

    meter.currentBuildup = 0;
    meter.isProcced = false;
    meter.remainingTurns = 0;
  }

  /** Advances active afflictions by one turn, invoking onTick and expiring finished meters. */
  tick(target: Being): void {
    for (const meter of this.meters.values()) {
      if (!meter.isProcced) {
        continue;
      }

      meter.effect.onTick(target);
      meter.remainingTurns = Math.max(0, meter.remainingTurns - 1);

      if (meter.remainingTurns === 0) {
        meter.isProcced = false;
      }
    }
  }
}
