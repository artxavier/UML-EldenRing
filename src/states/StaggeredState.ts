import type { Being } from "../beings/Being.js";
import type { BeingState } from "./BeingState.js";
import { NormalState } from "./NormalState.js";

/** Incapacitated state preventing actions until remaining stagger turns expire and poise resets. */
export class StaggeredState implements BeingState {
  /** Turns left before poise resets to maxPoise and state returns to NormalState. */
  remainingTurns: number;

  constructor(remainingTurns: number = 1) {
    this.remainingTurns = Math.max(1, remainingTurns);
  }

  canAct(): boolean {
    return false;
  }

  /** Advances state timers at turn start and returns the next active BeingState. */
  handlePhase(being: Being): BeingState {
    this.remainingTurns = Math.max(0, this.remainingTurns - 1);

    if (this.remainingTurns === 0) {
      being.vitals.currentPoise = being.vitals.maxPoise;
      return new NormalState();
    }

    return this;
  }
}
