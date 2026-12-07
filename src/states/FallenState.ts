import type { Being } from "../beings/Being.js";
import type { BeingState } from "./BeingState.js";
import { NormalState } from "./NormalState.js";

/** Defeated state preventing actions, either permanently or until a revival countdown completes. */
export class FallenState implements BeingState {
  /** Turns until revival at 50% max HP; 0 indicates permanent defeat. */
  revivesAfterTurns: number;
  public readonly cause: string;

  constructor(revivesAfterTurns: number = 0, cause: string = "Defeated") {
    this.revivesAfterTurns = Math.max(0, revivesAfterTurns);
    this.cause = cause;
  }
  /** Cause of defeat associated with this FallenState. */
  get deathCause(): string {
    return this.cause;
  }

  canAct(): boolean {
    return false;
  }

  /** Advances revival countdown at turn start and returns NormalState upon resurrection. */
  handlePhase(being: Being): BeingState {
    if (this.revivesAfterTurns === 0) {
      return this;
    }

    this.revivesAfterTurns -= 1;

    if (this.revivesAfterTurns === 0) {
      being.vitals.currentHp = Math.max(
        1,
        Math.floor(being.vitals.maxHp * 0.5),
      );
      return new NormalState();
    }

    return this;
  }
}
