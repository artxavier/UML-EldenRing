import type { Being } from "../beings/Being.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import { DamageType } from "../enums/DamageType.js";
import { StatusEffect } from "./StatusEffect.js";

/** Scarlet Rot affliction that inflicts severe percentage-based max HP damage per turn tick. */
export class ScarletRot extends StatusEffect {
  /** Fraction of target max HP dealt per tick (typically 0.035). */
  constructor(
    public readonly percentDamagePerTurn: number = 0.035,
    name: string = "Scarlet Rot",
    buildupThreshold: number = 180,
    defaultDuration: number = 5,
  ) {
    super(name, buildupThreshold, defaultDuration);
  }

  override onProc(_target: Being): void {
    // Scarlet Rot deals periodic damage on each turn tick rather than burst damage on proc.
  }

  override onTick(target: Being): void {
    const damage = Math.max(
      0,
      Math.floor(this.percentDamagePerTurn * target.vitals.maxHp),
    );
    if (damage > 0) {
      target.receiveDamage(
        new DamagePacket(new Map([[DamageType.STANDARD, damage]])),
      );
    }
  }
}
