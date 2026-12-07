import type { UpgradeMaterial } from "../materials/UpgradeMaterial.js";
import type { UpgradeProgress } from "./UpgradeProgress.js";

/** Interface implemented by items capable of advancing levels through UpgradeMaterials. */
export interface Upgradeable {
  readonly progress: UpgradeProgress;
  canAccept(material: UpgradeMaterial): boolean;
  getRuneCost(material: UpgradeMaterial): number;
  getRequiredQuantity(material: UpgradeMaterial): number;
  onUpgraded(material: UpgradeMaterial): void;
}
