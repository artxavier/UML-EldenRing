import type { Attributes } from "../beings/Attributes.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import type { DamageType } from "../enums/DamageType.js";
import type { MeleeWeaponCategory } from "../enums/MeleeWeaponCategory.js";
import { Weapon } from "./Weapon.js";
import type { WeaponProps } from "./Weapon.js";
import type { WeaponUpgradeState } from "./WeaponUpgradeState.js";

/** Configuration props for constructing a close-quarters melee weapon. */
export interface MeleeWeaponProps extends WeaponProps {
  reach: number;
  canTwoHand: boolean;
  twoHandedStrengthMultiplier: number;
  category: MeleeWeaponCategory;
  elementalType?: DamageType | undefined;
  baseElementalDamage?: number;
  poiseDamage?: number;
}

/** Close-quarters weapon supporting two-handed strength multipliers and physical/elemental damage packets. */
export class MeleeWeapon extends Weapon {
  readonly reach: number;
  readonly canTwoHand: boolean;
  readonly twoHandedStrengthMultiplier: number;
  readonly category: MeleeWeaponCategory;
  readonly elementalType?: DamageType | undefined;
  readonly baseElementalDamage: number;
  readonly poiseDamage: number;

  constructor(props: MeleeWeaponProps) {
    super(props);
    this.reach = props.reach;
    this.canTwoHand = props.canTwoHand;
    this.twoHandedStrengthMultiplier = props.twoHandedStrengthMultiplier;
    this.category = props.category;
    this.elementalType = props.elementalType;
    this.baseElementalDamage = props.baseElementalDamage ?? 0;
    this.poiseDamage = props.poiseDamage ?? 15;
  }

  /** Returns floored baseStrength * twoHandedStrengthMultiplier if canTwoHand and isTwoHanding. */
  getEffectiveStrength(baseStrength: number, isTwoHanding: boolean): number {
    return Math.floor(
      this.canTwoHand && isTwoHanding
        ? baseStrength * this.twoHandedStrengthMultiplier
        : baseStrength,
    );
  }

  changeUpgradeState(state: WeaponUpgradeState): void {
    this.upgradeState = state;
  }

  calculateDamage(stats: Attributes): DamagePacket {
    const maxLevel = Math.max(1, this.progress.maxLevel);
    const perLevel = this.progress.maxLevel === 10 ? 0.2 : 0.08;
    const forgeMultiplier = 1 + this.progress.level * perLevel;

    const upgradedPhysical = Math.floor(
      this.basePhysicalDamage * forgeMultiplier,
    );
    const physicalBonus = Math.floor(
      this.scaling.calculateBonus(upgradedPhysical, stats),
    );
    const totalPhysical = upgradedPhysical + physicalBonus;

    const damageValues = new Map<DamageType, number>([
      [this.physicalType, totalPhysical],
    ]);

    if (this.elementalType !== undefined && this.baseElementalDamage > 0) {
      const upgradedElemental = Math.floor(
        this.baseElementalDamage * forgeMultiplier,
      );
      const elementalBonus = Math.floor(
        this.scaling.calculateBonus(upgradedElemental, stats),
      );
      const totalElemental = upgradedElemental + elementalBonus;
      const current = damageValues.get(this.elementalType) ?? 0;
      damageValues.set(this.elementalType, current + totalElemental);
    }

    const packet = new DamagePacket(
      damageValues,
      [...this.applications],
      this.poiseDamage,
    );

    return this.upgradeState.stamp(packet);
  }
}
