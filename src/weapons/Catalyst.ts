import { HandEquipment } from "../items/equipment/HandEquipment.js";
import type { ScalingProfile } from "./ScalingProfile.js";
import type { ItemProps } from "../items/Item.js";
import type { CatalystCategory } from "../enums/CatalystCategory.js";
import type { ForgeTrack } from "./ForgeTrack.js";
import type { UpgradeProgress } from "../items/upgrade/UpgradeProgress.js";

/** Glintstone staff or sacred seal used to channel Sorceries and Incantations via attribute scaling. */
export class Catalyst extends HandEquipment {
  category: CatalystCategory;
  constructor(
    props: ItemProps & {
      weight?: number;
      baseUpgradeRuneCost?: number;
      maxLevel?: number;
      track?: ForgeTrack;
      progress?: UpgradeProgress;
      scaling: ScalingProfile;
      category: CatalystCategory;
    },
  ) {
    super(props);
    this.scaling = props.scaling;
    this.category = props.category;
  }
  public readonly scaling: ScalingProfile;
}
