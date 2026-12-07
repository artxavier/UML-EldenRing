import type { BeingState } from "../states/BeingState.js";
import { BeingEvent } from "./BeingEvent.js";
/** Event emitted upon transitioning between combat states (Normal, Staggered, or Fallen). */
export class StateChangedEvent extends BeingEvent {
  constructor(
    timestamp: number,
    public readonly from: BeingState,
    public readonly to: BeingState,
  ) {
    super(timestamp);
  }
  get previous(): BeingState {
    return this.from;
  }
  get next(): BeingState {
    return this.to;
  }
}
