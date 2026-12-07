import type { UpgradeMaterial } from "../items/materials/UpgradeMaterial.js";
import type { TrackKind } from "../enums/TrackKind.js";

/** Strategy interface defining upgrade material rules, stone quantities, and rune costs for a smithing path. */
export interface ForgeTrack {
  readonly kind: TrackKind;
  readonly maxLevel: number;
  isInfusable(): boolean;
  canAccept(material: UpgradeMaterial, currentLevel: number): boolean;
  getRequiredStoneQuantity(currentLevel: number): number;
  calculateRuneCost(targetLevel: number, baseCost: number): number;
}
