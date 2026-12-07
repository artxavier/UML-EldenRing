import { TrackKind } from "../enums/TrackKind.js";
import { UpgradeCategory } from "../enums/UpgradeCategory.js";
import type { UpgradeMaterial } from "../items/materials/UpgradeMaterial.js";
import type { ForgeTrack } from "./ForgeTrack.js";

/** 10-level non-infusable upgrade track consuming one Somber Smithing Stone per tier. */
export class SomberForgeTrack implements ForgeTrack {
  public readonly maxLevel: number = 10;
  public readonly kind: TrackKind = TrackKind.SOMBER;

  isInfusable(): boolean {
    return false;
  }

  /** Validates SMITHING_STONE of SOMBER track matching tier currentLevel + 1 (or isFinal at +9). */
  canAccept(material: UpgradeMaterial, currentLevel: number): boolean {
    if (material.category !== UpgradeCategory.SMITHING_STONE) {
      return false;
    }

    if (material.trackKind !== undefined && material.trackKind !== this.kind) {
      return false;
    }

    if (currentLevel === this.maxLevel - 1) {
      return material.isFinal;
    }

    if (currentLevel < 0 || currentLevel >= this.maxLevel - 1) {
      return false;
    }

    const expectedTier = currentLevel + 1;
    return !material.isFinal && material.tier === expectedTier;
  }

  getRequiredStoneQuantity(_currentLevel: number): number {
    return 1;
  }

  calculateRuneCost(targetLevel: number, baseCost: number): number {
    return Math.floor(baseCost * (1 + targetLevel * 0.5));
  }
}
