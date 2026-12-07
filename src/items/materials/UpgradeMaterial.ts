import type { Being } from "../../beings/Being.js";
import type { TrackKind } from "../../enums/TrackKind.js";
import type { UpgradeCategory } from "../../enums/UpgradeCategory.js";
import type { ItemProps } from "../Item.js";
import type { Upgradeable } from "../upgrade/Upgradeable.js";
import { UpgradeRecord } from "../upgrade/UpgradeRecord.js";
import { Material } from "./Material.js";

/** Configuration props for constructing an upgrade material. */
export interface UpgradeMaterialProps extends ItemProps {
  category: UpgradeCategory;
  tier: number;
  isFinal?: boolean;
  trackKind?: TrackKind | undefined;
}

/** Smithing stone, glovewort, or sacred tear executing atomic 5-step upgrades on Upgradeables. */
export class UpgradeMaterial extends Material {
  readonly category: UpgradeCategory;
  readonly tier: number;
  /** Marks a max-tier stone capable of promoting a weapon to GodSlayingState. */
  readonly isFinal: boolean;
  trackKind: TrackKind | undefined;

  constructor(props: UpgradeMaterialProps) {
    super(props);
    this.category = props.category;
    this.tier = props.tier;
    this.isFinal = props.isFinal ?? false;
    this.trackKind = props.trackKind;
  }

  /** Atomically validates compatibility, spends runes, consumes materials, advances level, and notifies target. */
  enhance(target: Upgradeable, payer: Being): boolean {
    const requiredQuantity = target.getRequiredQuantity(this);
    const runeCost = target.getRuneCost(this);

    if (
      !target.canAccept(this) ||
      !target.progress.canAdvance() ||
      requiredQuantity <= 0 ||
      runeCost < 0 ||
      !payer.inventory.has(this, requiredQuantity)
    ) {
      return false;
    }

    if (!payer.wallet.spend(runeCost)) {
      return false;
    }

    if (!payer.inventory.remove(this, requiredQuantity)) {
      return false;
    }

    const targetLevel = target.progress.level + 1;
    const record = new UpgradeRecord(
      targetLevel,
      runeCost,
      Date.now(),
      this,
      payer,
    );

    target.progress.advance(record);
    target.onUpgraded(this);

    return true;
  }
}
