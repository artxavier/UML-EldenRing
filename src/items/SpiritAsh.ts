import type { Attributes } from "../beings/Attributes.js";
import type { Spirit } from "../beings/Spirit.js";
import type { SpiritTemplate } from "../beings/SpiritTemplate.js";
import type { ResourceCost } from "../core/ResourceCost.js";
import { UpgradeCategory } from "../enums/UpgradeCategory.js";
import type { SpiritFactory } from "../factories/SpiritFactory.js";
import { Item } from "./Item.js";
import type { ItemProps } from "./Item.js";
import type { UpgradeMaterial } from "./materials/UpgradeMaterial.js";
import type { Upgradeable } from "./upgrade/Upgradeable.js";
import { UpgradeProgress } from "./upgrade/UpgradeProgress.js";

/** Configuration props for constructing an upgradeable Spirit Ash vessel. */
export interface SpiritAshProps extends ItemProps {
  progress?: UpgradeProgress;
  binds?: Spirit;
  template: SpiritTemplate;
  summonCost: ResourceCost;
}

/** Upgradeable spirit vessel capable of materializing an allied Spirit via SpiritFactory. */
export class SpiritAsh extends Item implements Upgradeable {
  readonly progress: UpgradeProgress;
  binds: Spirit | undefined;
  template: SpiritTemplate;
  summonCost: ResourceCost;

  private readonly baseBoundMaxHp: number | undefined;
  private readonly baseBoundAttributes: Attributes | undefined;

  constructor(props: SpiritAshProps) {
    super(props);
    this.progress = props.progress ?? new UpgradeProgress(10);
    this.binds = props.binds;
    this.template = props.template;
    this.summonCost = props.summonCost;

    this.baseBoundMaxHp = props.binds?.vitals.maxHp;
    this.baseBoundAttributes = props.binds?.baseAttributes.clone();
  }

  canAccept(material: UpgradeMaterial): boolean {
    if (material.category !== UpgradeCategory.GLOVEWORT) {
      return false;
    }

    const currentLevel = this.progress.level;

    if (currentLevel === this.progress.maxLevel - 1) {
      return material.isFinal;
    }

    if (currentLevel < 0 || currentLevel >= this.progress.maxLevel - 1) {
      return false;
    }

    const expectedTier = currentLevel + 1;
    return !material.isFinal && material.tier === expectedTier;
  }

  getRuneCost(_material: UpgradeMaterial): number {
    return 200 * (this.progress.level + 1);
  }

  getRequiredQuantity(_material: UpgradeMaterial): number {
    return 1;
  }

  onUpgraded(_material: UpgradeMaterial): void {
    if (
      !this.binds ||
      this.baseBoundMaxHp === undefined ||
      this.baseBoundAttributes === undefined
    ) {
      return;
    }
    const scale = 1 + this.progress.level * 0.1;
    this.binds.vitals.maxHp = Math.floor(this.baseBoundMaxHp * scale);
    this.binds.vitals.currentHp = this.binds.vitals.maxHp;
    this.applyAttributeScale(
      this.binds.baseAttributes,
      this.baseBoundAttributes,
      scale,
    );
  }

  /** Instantiates a Spirit from template scaled by the SpiritAsh's current upgrade level. */
  materialize(factory: SpiritFactory): Spirit {
    const spirit = factory.createBeing(this.template);
    const scale = 1 + this.progress.level * 0.1;

    if (scale > 1) {
      spirit.vitals.maxHp = Math.floor(spirit.vitals.maxHp * scale);
      spirit.vitals.currentHp = spirit.vitals.maxHp;
      this.applyAttributeScale(
        spirit.baseAttributes,
        spirit.baseAttributes,
        scale,
      );
    }

    return spirit;
  }

  private applyAttributeScale(
    target: Attributes,
    source: Attributes,
    scale: number,
  ): void {
    target.vigor = Math.floor(source.vigor * scale);
    target.mind = Math.floor(source.mind * scale);
    target.endurance = Math.floor(source.endurance * scale);
    target.strength = Math.floor(source.strength * scale);
    target.dexterity = Math.floor(source.dexterity * scale);
    target.intelligence = Math.floor(source.intelligence * scale);
    target.faith = Math.floor(source.faith * scale);
    target.arcane = Math.floor(source.arcane * scale);
  }
}
