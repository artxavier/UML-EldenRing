import type { Being } from "../beings/Being.js";
import { StaggeredState } from "../states/StaggeredState.js";
import { StatusEffect } from "./StatusEffect.js";

/** Sleep affliction that forces the target into a StaggeredState for a set number of turns. */
export class Sleep extends StatusEffect {
  /** Duration in turns the target remains incapacitated in StaggeredState. */
  constructor(
    public readonly sleepTurns: number = 1,
    name: string = "Sleep",
    buildupThreshold: number = 130,
    defaultDuration: number = 1,
  ) {
    super(name, buildupThreshold, defaultDuration);
  }

  override onProc(target: Being): void {
    if (target.vitals.currentHp > 0) {
      target.changeState(new StaggeredState(this.sleepTurns));
    }
  }

  override onTick(_target: Being): void {}
}
