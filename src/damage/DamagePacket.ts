import type { DamageType } from "../enums/DamageType.js";
import type { StatusApplication } from "../status/StatusApplication.js";

/** Immutable payload carrying typed damage values, status applications, poise damage, and the godSlaying flag. */
export class DamagePacket {
  constructor(
    public readonly damages: ReadonlyMap<DamageType, number> = new Map(),
    public readonly statusApplications: readonly StatusApplication[] = [],
    public readonly poiseDamage = 0,
    /** Allows this packet to bypass Divinity damage immunity when true. */
    public readonly godSlaying = false,
  ) {}
  get totalDamage(): number {
    let total = 0;
    this.damages.forEach((damage: number) => {
      total += damage;
    });
    return total;
  }
  /** Returns a copy of this packet flagged with godSlaying = true. */
  withGodSlaying(): DamagePacket {
    return new DamagePacket(
      this.damages,
      this.statusApplications,
      this.poiseDamage,
      true,
    );
  }
}
