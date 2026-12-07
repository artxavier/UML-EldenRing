import type { Being } from "../beings/Being.js";
import type { BeingState } from "./BeingState.js";

/** Default combat state allowing full actions and normal defense multipliers. */
export class NormalState implements BeingState {
  constructor(
    /** Incoming damage multiplier in normal stance (1.0 = baseline). */
    public defenseMultiplier = 1,
  ) {}
  canAct(): boolean {
    return true;
  }
  handlePhase(being: Being): BeingState {
    return this;
  }
}
