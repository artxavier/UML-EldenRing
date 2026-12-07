import type { StatusEffect } from "./StatusEffect.js";

/** Value object pairing a StatusEffect with the buildup amount inflicted by an attack or item. */
export class StatusApplication {
  constructor(
    public readonly effect: StatusEffect,
    public readonly buildupAmount: number,
  ) {}
  /** Alias compatible with the UML and combat model terminology. */
  get buildup(): number {
    return this.buildupAmount;
  }
}
