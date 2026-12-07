import type { Being } from "../beings/Being.js";

/** State pattern interface governing action eligibility and turn phase transitions for a Being. */
export interface BeingState {
  canAct(): boolean;
  /** Advances state timers at turn start and returns the next active BeingState. */
  handlePhase(being: Being): BeingState;
}
