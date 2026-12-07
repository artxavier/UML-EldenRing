import type { DamagePacket } from "../damage/DamagePacket.js";
import { BeingEvent } from "./BeingEvent.js";
/** Event emitted whenever a being receives a DamagePacket in combat. */
export class DamagedEvent extends BeingEvent {
  constructor(
    timestamp: number,
    public readonly packet: DamagePacket,
  ) {
    super(timestamp);
  }
}
