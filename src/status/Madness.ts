import type { Being } from "../beings/Being.js";
import { Human } from "../beings/mortal/Human.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import { DamageType } from "../enums/DamageType.js";
import { StaggeredState } from "../states/StaggeredState.js";
import { StatusEffect } from "./StatusEffect.js";

/** Frenzied Flame affliction affecting only Humans, draining FP, dealing HP damage, and staggering on proc. */
export class Madness extends StatusEffect {
  /** Flat FP drained from the target when Madness procs. */
  /** Number of turns the target is forced into StaggeredState on proc. */
  constructor(
    public readonly fpDrain: number = 30,
    public readonly staggerTurns: number = 1,
    name: string = "Madness",
    buildupThreshold: number = 140,
    defaultDuration: number = 0,
  ) {
    super(name, buildupThreshold, defaultDuration);
  }

  override canAffect(target: Being): boolean {
    return target instanceof Human;
  }

  override onProc(target: Being): void {
    target.vitals.currentFp = Math.max(
      0,
      target.vitals.currentFp - this.fpDrain,
    );
    const damage = Math.floor(target.vitals.maxHp * 0.15);
    target.receiveDamage(
      new DamagePacket(new Map([[DamageType.FIRE, damage]])),
    );

    if (target.vitals.currentHp > 0) {
      target.changeState(new StaggeredState(this.staggerTurns));
    }
  }
}
