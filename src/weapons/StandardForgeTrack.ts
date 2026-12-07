import { TrackKind } from "../enums/TrackKind.js";
import { UpgradeCategory } from "../enums/UpgradeCategory.js";
import type { UpgradeMaterial } from "../items/materials/UpgradeMaterial.js";
import type { ForgeTrack } from "./ForgeTrack.js";

/** 25-level infusable upgrade track consuming tiered Smithing Stones in 2/4/6 increments. */
export class StandardForgeTrack implements ForgeTrack {
  public readonly maxLevel: number = 25;
  public readonly kind: TrackKind = TrackKind.STANDARD;

  isInfusable(): boolean {
    return true;
  }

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

    const expectedTier = Math.floor(currentLevel / 3) + 1;
    return !material.isFinal && material.tier === expectedTier;
  }

  getRequiredStoneQuantity(currentLevel: number): number {
    if (currentLevel >= this.maxLevel - 1) {
      return 1;
    }

    const subTier = currentLevel % 3;
    if (subTier === 0) {
      return 2;
    }
    if (subTier === 1) {
      return 4;
    }
    return 6;
  }

  calculateRuneCost(targetLevel: number, baseCost: number): number {
    return Math.floor(baseCost * (1 + targetLevel * 0.25));
  }
}
