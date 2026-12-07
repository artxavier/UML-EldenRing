import { UpgradeCategory } from "../../enums/UpgradeCategory.js";
import type { ItemProps } from "../Item.js";
import type { UpgradeMaterial } from "../materials/UpgradeMaterial.js";
import type { Upgradeable } from "../upgrade/Upgradeable.js";
import { UpgradeProgress } from "../upgrade/UpgradeProgress.js";
import { ReusableConsumable } from "./ReusableConsumable.js";

/** Configuration props for constructing a rest-replenished Sacred Flask. */
export interface FlaskProps extends ItemProps {
  maxCharges: number;
  potencyMultiplier?: number;
  progress?: UpgradeProgress;
  requiresResting?: boolean;
  baseHealAmount?: number;
  baseFpRestoreAmount?: number;
}

/** Abstract rest-replenished vessel upgradeable with Sacred Blessings to increase healing potency. */
export abstract class Flask extends ReusableConsumable implements Upgradeable {
  charges: number;
  maxCharges: number;
  /** Healing/FP multiplier scaled by +10% per upgrade level (1.0 up to 2.2 at +12). */
  potencyMultiplier: number;
  readonly progress: UpgradeProgress;

  constructor(props: FlaskProps) {
    super(props);
    this.maxCharges = props.maxCharges;
    this.charges = props.maxCharges;
    this.progress = props.progress ?? new UpgradeProgress(12);
    this.potencyMultiplier =
      props.potencyMultiplier ?? 1 + this.progress.level * 0.1;
  }

  /** Restores current charges back to maxCharges when resting at a Site of Grace. */
  replenish(): void {
    this.charges = this.maxCharges;
  }

  canAccept(material: UpgradeMaterial): boolean {
    return material.category === UpgradeCategory.SACRED_BLESSING;
  }

  getRuneCost(_material: UpgradeMaterial): number {
    return 0;
  }

  getRequiredQuantity(_material: UpgradeMaterial): number {
    return 1;
  }

  onUpgraded(_material: UpgradeMaterial): void {
    this.potencyMultiplier = 1 + this.progress.level * 0.1;
  }
}
