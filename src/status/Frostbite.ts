import type { Being } from "../beings/Being.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import { AttributeName } from "../enums/AttributeName.js";
import { DamageType } from "../enums/DamageType.js";
import { Modifier } from "../modifiers/Modifier.js";
import { StatusEffect } from "./StatusEffect.js";

/** Frost affliction that deals burst damage on proc and temporarily lowers target defense. */
export class Frostbite extends StatusEffect {
  /** Fractional defense penalty applied for defaultDuration turns (typically 0.20). */
  constructor(
    public readonly percentMaxHpDamage: number = 0.1,
    public readonly defenseReduction: number = 0.2,
    name: string = "Frostbite",
    buildupThreshold: number = 150,
    defaultDuration: number = 3,
  ) {
    super(name, buildupThreshold, defaultDuration);
  }

  override onProc(target: Being): void {
    const damage = Math.floor(target.vitals.maxHp * this.percentMaxHpDamage);
    target.receiveDamage(
      new DamagePacket(new Map([[DamageType.MAGIC, damage]])),
    );

    const factor = Math.max(0, 1 - this.defenseReduction);
    const debuff = new Modifier(
      "Frostbite Defense Reduction",
      new Map(),
      new Map([[AttributeName.ENDURANCE, factor]]),
      this.defaultDuration,
    );
    target.activeModifiers.push(debuff);
  }
}
