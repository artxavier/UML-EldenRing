import type { Combatant } from "./Combatant.js";
import type { Being } from "./Being.js";
import type { Vitals } from "../core/Vitals.js";
import type { Attributes } from "./Attributes.js";
import type { CombatStrategy } from "../strategies/CombatStrategy.js";
import type { DamagePacket } from "../damage/DamagePacket.js";
import type { BeingObserver } from "../observers/BeingObserver.js";
import type { BeingEvent } from "../events/BeingEvent.js";

/** Abstract Decorator wrapping a Combatant to dynamically alter identity, stats, or actions. */
export abstract class FormDecorator implements Combatant {
  constructor(
    public readonly wrapped: Combatant,
    public readonly core: Being,
  ) {}
  get name(): string {
    return this.wrapped.name;
  }
  get vitals(): Vitals {
    return this.wrapped.vitals;
  }
  get attributes(): Attributes {
    return this.wrapped.attributes;
  }
  get effectiveAttributes(): Attributes {
    return this.wrapped.effectiveAttributes;
  }
  get combatStrategy(): CombatStrategy | undefined {
    return this.wrapped.combatStrategy;
  }
  executeTurn(target: Combatant): void {
    this.prepare();
    this.performAction(target);
    this.recover();
  }
  prepare(): void {
    this.wrapped.prepare();
  }
  performAction(target: Combatant): void {
    this.wrapped.performAction(target);
  }
  recover(): void {
    this.wrapped.recover();
  }
  receiveDamage(packet: DamagePacket): void {
    this.wrapped.receiveDamage(packet);
  }
  attach(observer: BeingObserver): void {
    this.wrapped.attach(observer);
  }
  detach(observer: BeingObserver): void {
    this.wrapped.detach(observer);
  }
}
