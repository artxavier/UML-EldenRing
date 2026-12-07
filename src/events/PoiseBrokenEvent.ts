import { BeingEvent } from "./BeingEvent.js";
/** Event emitted when a being's poise reaches zero, triggering a stagger transition. */
export class PoiseBrokenEvent extends BeingEvent {
  constructor(timestamp: number) {
    super(timestamp);
  }
}
