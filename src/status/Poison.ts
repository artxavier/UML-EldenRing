import type { Being } from "../beings/Being.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import { DamageType } from "../enums/DamageType.js";
import { StatusEffect } from "./StatusEffect.js";

/** Poison affliction that inflicts flat periodic damage on each active turn tick. */
export class Poison extends StatusEffect {
  /** Flat HP damage dealt on every active turn tick. */
  constructor(
    public readonly damagePerTurn: number = 10,
    name: string = "Poison",
    buildupThreshold: number = 120,
    defaultDuration: number = 5,
  ) {
    super(name, buildupThreshold, defaultDuration);
  }

  override onProc(_target: Being): void {
    // Poison deals periodic damage on each turn tick rather than burst damage on proc.
  }

  override onTick(target: Being): void {
    const damage = Math.max(0, Math.floor(this.damagePerTurn));
    if (damage > 0) {
      target.receiveDamage(
        new DamagePacket(new Map([[DamageType.STANDARD, damage]])),
      );
    }
  }
}
