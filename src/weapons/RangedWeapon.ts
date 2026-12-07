import type { Attributes } from "../beings/Attributes.js";
import { DamagePacket } from "../damage/DamagePacket.js";
import type { DamageType } from "../enums/DamageType.js";
import type { RangedWeaponCategory } from "../enums/RangedWeaponCategory.js";
import { Weapon } from "./Weapon.js";
import type { WeaponProps } from "./Weapon.js";
import type { WeaponUpgradeState } from "./WeaponUpgradeState.js";

/** Configuration props for constructing a distance weapon firing ammunition. */
export interface RangedWeaponProps extends WeaponProps {
  effectiveRange?: number;
  range?: number;
  category: RangedWeaponCategory;
  elementalType?: DamageType | undefined;
  baseElementalDamage?: number;
  poiseDamage?: number;
}

/** Distance weapon firing ammunition across a defined effective range. */
export class RangedWeapon extends Weapon {
  readonly effectiveRange: number;
  readonly category: RangedWeaponCategory;
  readonly elementalType?: DamageType | undefined;
  readonly baseElementalDamage: number;
  readonly poiseDamage: number;

  constructor(props: RangedWeaponProps) {
    super(props);
    this.effectiveRange = props.effectiveRange ?? props.range ?? 30;
    this.category = props.category;
    this.elementalType = props.elementalType;
    this.baseElementalDamage = props.baseElementalDamage ?? 0;
    this.poiseDamage = props.poiseDamage ?? 5;
  }

  /** Alias for the effective ranged attack distance. */
  get range(): number {
    return this.effectiveRange;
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
