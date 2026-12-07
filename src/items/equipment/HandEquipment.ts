import type { ForgeTrack } from "../../weapons/ForgeTrack.js";
import { StandardForgeTrack } from "../../weapons/StandardForgeTrack.js";
import type { ItemProps } from "../Item.js";
import type { UpgradeMaterial } from "../materials/UpgradeMaterial.js";
import type { Upgradeable } from "../upgrade/Upgradeable.js";
import { UpgradeProgress } from "../upgrade/UpgradeProgress.js";
import { Equipment } from "./Equipment.js";

/** Abstract weapon, shield, or catalyst equippable in hand slots and upgradeable along a ForgeTrack. */
export abstract class HandEquipment extends Equipment implements Upgradeable {
  readonly baseUpgradeRuneCost: number;
  readonly progress: UpgradeProgress;
  readonly track: ForgeTrack;

  constructor(
    props: ItemProps & {
      weight?: number;
      baseUpgradeRuneCost?: number;
      track?: ForgeTrack;
      progress?: UpgradeProgress;
    },
  ) {
    super(props);
    this.track = props.track ?? new StandardForgeTrack();
    this.progress = props.progress ?? new UpgradeProgress(this.track.maxLevel);
    this.baseUpgradeRuneCost = props.baseUpgradeRuneCost ?? 0;
  }

  canAccept(material: UpgradeMaterial): boolean {
    return this.track.canAccept(material, this.progress.level);
  }

  getRuneCost(_material: UpgradeMaterial): number {
    return this.track.calculateRuneCost(
      this.progress.level + 1,
      this.baseUpgradeRuneCost,
    );
  }

  getRequiredQuantity(_material: UpgradeMaterial): number {
    return this.track.getRequiredStoneQuantity(this.progress.level);
  }

  onUpgraded(_material: UpgradeMaterial): void {}
}
