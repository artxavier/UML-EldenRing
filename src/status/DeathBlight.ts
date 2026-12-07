import type { Being } from "../beings/Being.js";
import { Human } from "../beings/mortal/Human.js";
import { FallenState } from "../states/FallenState.js";
import { FallenEvent } from "../events/FallenEvent.js";
import { StatusEffect } from "./StatusEffect.js";

/** Death Blight affliction affecting only Humans, instantly reducing current HP to zero on proc. */
export class DeathBlight extends StatusEffect {
  /** Immediately sets target currentHp to 0 on proc when true. */
  constructor(
    public readonly instantKill: boolean = true,
    name: string = "Death Blight",
    buildupThreshold: number = 150,
    defaultDuration: number = 0,
  ) {
    super(name, buildupThreshold, defaultDuration);
  }
  override canAffect(target: Being): boolean {
    return target instanceof Human;
  }
  override onProc(target: Being): void {
    if (this.instantKill) {
      target.vitals.currentHp = 0;
      if (!(target.state instanceof FallenState)) {
        target.changeState(target.createFallenState("Death Blight"));
        target.notifyObservers(new FallenEvent(Date.now(), "Death Blight"));
      }
    }
  }
}
