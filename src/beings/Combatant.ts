import type { Attributes } from "./Attributes.js";
import type { Being } from "./Being.js";
import type { Vitals } from "../core/Vitals.js";
import type { CombatStrategy } from "../strategies/CombatStrategy.js";

/** Polymorphic combat interface implemented by both core Beings and FormDecorators. */
export interface Combatant {
  readonly name: string;
  readonly core: Being;
  readonly vitals: Vitals;
  readonly attributes: Attributes;
  readonly effectiveAttributes: Attributes;
  readonly combatStrategy: CombatStrategy | undefined;
  executeTurn(target: Combatant): void;
  prepare(): void;
  performAction(target: Combatant): void;
  recover(): void;
  receiveDamage(packet: DamagePacket): void;
  attach(observer: BeingObserver): void;
  detach(observer: BeingObserver): void;
}

import type { DamagePacket } from "../damage/DamagePacket.js";
import type { BeingObserver } from "../observers/BeingObserver.js";
