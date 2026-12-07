import type { BeingProps } from "../Being.js";
import { FallenState } from "../../states/FallenState.js";
import { Undead } from "./Undead.js";

/** Undead warrior capable of reanimating after a timed FallenState unless permanently slain. */
export class Skeleton extends Undead {
  canReanimate: boolean = true;
  /** Number of turns spent in FallenState before reviving when canReanimate is true. */
  reanimationTimer: number = 2;

  constructor(
    props: BeingProps & {
      canReanimate?: boolean;
      reanimationTimer?: number;
      deathAffinity?: number;
    } = {},
  ) {
    super(props);
    this.canReanimate = props.canReanimate ?? true;
    this.reanimationTimer = props.reanimationTimer ?? 2;
  }

  public override createFallenState(cause: string): FallenState {
    return new FallenState(
      this.canReanimate ? this.reanimationTimer : 0,
      cause,
    );
  }
}
