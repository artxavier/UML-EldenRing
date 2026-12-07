import type { ShieldCategory } from "../enums/ShieldCategory.js";
import { HandEquipment } from "../items/equipment/HandEquipment.js";
import type { ItemProps } from "../items/Item.js";
import type { ForgeTrack } from "./ForgeTrack.js";
import type { UpgradeProgress } from "../items/upgrade/UpgradeProgress.js";
import type { DamageType } from "../enums/DamageType.js";

/** Defensive hand equipment providing guard boost mitigation against incoming attacks. */
export class Shield extends HandEquipment {
  public readonly guardBoost: number;
  public readonly negations: ReadonlyMap<DamageType, number>;
  category: ShieldCategory;
  constructor(
    props: ItemProps & {
      weight?: number;
      baseUpgradeRuneCost?: number;
      maxLevel?: number;
      track?: ForgeTrack;
      progress?: UpgradeProgress;
      guardBoost: number;
      category: ShieldCategory;
      negations?: ReadonlyMap<DamageType, number>;
    },
  ) {
    super(props);
    this.guardBoost = props.guardBoost;
    this.category = props.category;
    this.negations = props.negations ?? new Map();
  }
}
