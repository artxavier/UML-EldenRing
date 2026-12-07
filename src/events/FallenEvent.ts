import { BeingEvent } from "./BeingEvent.js";
/** Event emitted when a being's HP drops to zero, recording the cause of defeat. */
export class FallenEvent extends BeingEvent {
  constructor(
    timestamp: number,
    public readonly cause: string,
  ) {
    super(timestamp);
  }
}
