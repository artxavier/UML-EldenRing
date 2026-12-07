import type { Attributes } from "../beings/Attributes.js";
import { ResourceCost } from "../core/ResourceCost.js";
import type { DamagePacket } from "../damage/DamagePacket.js";
import { DamageType } from "../enums/DamageType.js";
import { HandEquipment } from "../items/equipment/HandEquipment.js";
import type { ItemProps } from "../items/Item.js";
import type { UpgradeMaterial } from "../items/materials/UpgradeMaterial.js";
import type { UpgradeProgress } from "../items/upgrade/UpgradeProgress.js";
import type { StatusApplication } from "../status/StatusApplication.js";
import type { DamageSource } from "./DamageSource.js";
import type { ForgeTrack } from "./ForgeTrack.js";
import { MortalForgedState } from "./MortalForgedState.js";
import { ScalingProfile } from "./ScalingProfile.js";
import type { Skill } from "./Skill.js";
import type { WeaponUpgradeState } from "./WeaponUpgradeState.js";

/** Configuration props for constructing an offensive weapon. */
export interface WeaponProps extends ItemProps {
  weight?: number;
  baseUpgradeRuneCost?: number;
  track?: ForgeTrack;
  progress?: UpgradeProgress;
  baseCost?: ResourceCost;
  basePhysicalDamage?: number;
  scaling?: ScalingProfile;
  equips?: Skill | undefined;
  applications?: StatusApplication[];
  physicalType?: DamageType;
}

/** Abstract base class for offensive armaments combining scaling, forge progression, and upgrade state. */
export abstract class Weapon extends HandEquipment implements DamageSource {
  readonly baseCost: ResourceCost;
  readonly scaling: ScalingProfile;
  readonly equips: Skill | undefined;
  readonly applications: StatusApplication[];
  readonly physicalType: DamageType;
  /** Unscaled base damage before forge level multipliers and attribute scaling bonuses. */
  protected readonly basePhysicalDamage: number;
  upgradeState: WeaponUpgradeState = new MortalForgedState();

  constructor(props: WeaponProps) {
    super(props);
    this.baseCost = props.baseCost ?? new ResourceCost();
    this.basePhysicalDamage = props.basePhysicalDamage ?? 0;
    this.scaling = props.scaling ?? new ScalingProfile(new Map());
    this.equips = props.equips;
    this.applications = props.applications ?? [];
    this.physicalType = props.physicalType ?? DamageType.STANDARD;
  }

  get cost(): ResourceCost {
    return this.baseCost;
  }

  abstract changeUpgradeState(state: WeaponUpgradeState): void;
  abstract calculateDamage(stats: Attributes): DamagePacket;

  override onUpgraded(material: UpgradeMaterial): void {
    this.upgradeState.onUpgrade(this, material);
  }
}
