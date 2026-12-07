import type { Being } from "../beings/Being.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import { DamageType } from "../enums/DamageType.js";
import { StatusEffect } from "./StatusEffect.js";

/** Bleed affliction that deals immediate percentage-based damage relative to the target's max HP on proc. */
export class Hemorrhage extends StatusEffect {
  /** Fraction of target max HP dealt as burst damage on proc (typically 0.15). */
  constructor(
    public readonly percentMaxHpDamage: number = 0.15,
    name: string = "Hemorrhage",
    buildupThreshold: number = 150,
    defaultDuration: number = 0,
  ) {
    super(name, buildupThreshold, defaultDuration);
  }

  override onProc(target: Being): void {
    const damage = Math.floor(target.vitals.maxHp * this.percentMaxHpDamage);
    target.receiveDamage(
      new DamagePacket(new Map([[DamageType.STANDARD, damage]])),
    );
  }
}
