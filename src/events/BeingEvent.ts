/** Abstract base class for domain events emitted by a Being to its observers. */
export abstract class BeingEvent {
  constructor(public readonly timestamp: number) {}
}
