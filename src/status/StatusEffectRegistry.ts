import type { StatusEffect } from "./StatusEffect.js";

/** Centralized registry for storing and resolving StatusEffect instances by name. */
export class StatusEffectRegistry {
  public readonly effects: Map<string, StatusEffect> = new Map();
  constructor() {}
  register(effect: StatusEffect): void {
    this.effects.set(effect.name, effect);
  }
  get(name: string): StatusEffect {
    const effect = this.effects.get(name);
    if (!effect) throw new Error(`StatusEffect not found: ${name}`);
    return effect;
  }
}
