import type { Being } from "../beings/Being.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import { DamageType } from "../enums/DamageType.js";
import { StatusEffect } from "./StatusEffect.js";

/** Rune of Death affliction that reduces max HP on proc and drains percentage HP per tick. */
export class DestinedDeath extends StatusEffect {
  /** Fraction by which target max HP is reduced on proc (typically 0.10). */
  /** Minimum HP cap preventing max HP reduction from killing outright (typically 1). */
  constructor(
    public readonly maxHpReduction: number = 0.1,
    public readonly percentDamagePerTurn: number = 0.01,
    public readonly minHpFloor: number = 1,
    name: string = "Destined Death",
    buildupThreshold: number = 200,
    defaultDuration: number = 4,
  ) {
    super(name, buildupThreshold, defaultDuration);
  }
  override onProc(target: Being): void {
    const reducedMaxHp = Math.floor(
      target.vitals.maxHp * (1 - this.maxHpReduction),
    );
    target.vitals.maxHp = Math.max(this.minHpFloor, reducedMaxHp);
    target.vitals.currentHp = Math.min(
      target.vitals.currentHp,
      target.vitals.maxHp,
    );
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
