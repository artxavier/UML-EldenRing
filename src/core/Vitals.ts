import type { DamagePacket } from "../damage/DamagePacket.js";
import type { Loadout } from "./Loadout.js";
import type { ResourceCost } from "./ResourceCost.js";

/** Tracks HP, FP, stamina, and poise, handling damage, healing, resource costs, and turn recovery. */
export class Vitals {
  constructor(
    public currentHp = 0,
    public maxHp = 0,
    public currentFp = 0,
    public maxFp = 0,
    public currentStamina = 0,
    public maxStamina = 0,
    public currentPoise = 0,
    public maxPoise = 0,
  ) {}
  /** Updates maxPoise from equipped armor while preserving current poise ratio. */
  recalculateMaxPoise(loadout: Loadout): void {
    const newMaxPoise = loadout.totalPoise;
    if (this.maxPoise > 0) {
      this.currentPoise = Math.floor(
        newMaxPoise * (this.currentPoise / this.maxPoise),
      );
    } else {
      this.currentPoise = newMaxPoise;
    }
    this.maxPoise = newMaxPoise;
  }
  /** Subtracts total packet damage from HP and poiseDamage from currentPoise, clamped at 0. */
  receive(packet: DamagePacket): void {
    this.currentHp = Math.max(0, this.currentHp - packet.totalDamage);
    this.currentPoise = Math.max(0, this.currentPoise - packet.poiseDamage);
  }
  isPoiseBroken(): boolean {
    if (this.maxPoise > 0) {
      return this.currentPoise <= 0;
    }
    return false;
  }
  heal(hp: number, fp: number): void {
    this.currentHp = Math.min(this.currentHp + hp, this.maxHp);
    this.currentFp = Math.min(this.currentFp + fp, this.maxFp);
  }
  spendCost(cost: ResourceCost): boolean {
    if (this.currentStamina >= cost.stamina && this.currentFp >= cost.fp) {
      this.currentStamina -= cost.stamina;
      this.currentFp -= cost.fp;
      return true;
    }
    return false;
  }
  /** Regenerates 30% of maxStamina at the end of a turn, capped at maxStamina. */
  recover(): void {
    this.currentStamina = Math.min(
      this.currentStamina + this.maxStamina * 0.3,
      this.maxStamina,
    );
  }
}
