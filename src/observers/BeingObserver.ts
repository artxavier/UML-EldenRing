import type { Combatant } from "../beings/Combatant.js";
import type { BeingEvent } from "../events/BeingEvent.js";

/** Observer pattern interface for entities reacting to domain events emitted by a Combatant. */
export interface BeingObserver {
  update(subject: Combatant, event: BeingEvent): void;
}
