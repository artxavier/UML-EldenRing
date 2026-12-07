import type { Being } from "../../beings/Being.js";
import type { Unlockable } from "./Unlockable.js";
/** Unlocks a weapon affinity infusion option at Sites of Grace. */
export class InfusionUnlock implements Unlockable {
  constructor(public readonly affinityName: string) {}
  unlockFor(bearer: Being): void {
    if (!bearer.unlockedInfusions.includes(this.affinityName)) {
      bearer.unlockedInfusions.push(this.affinityName);
    }
  }
}
