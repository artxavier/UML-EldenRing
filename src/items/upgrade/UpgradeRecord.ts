import type { Being } from "../../beings/Being.js";
import type { UpgradeMaterial } from "../materials/UpgradeMaterial.js";

/** Immutable audit record capturing target level, rune cost, and timestamp of an upgrade. */
export class UpgradeRecord {
  constructor(
    public readonly targetLevel: number,
    public readonly runeCost: number,
    public readonly timestamp: number,
    public readonly material: UpgradeMaterial | undefined = undefined,
    public readonly payer: Being | undefined = undefined,
  ) {}
}
