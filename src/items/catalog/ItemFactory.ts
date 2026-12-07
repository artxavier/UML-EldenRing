import type { ItemCatalogEntry } from "./ItemCatalogEntry.js";
import type { Item } from "../Item.js";
import type { StatusEffectRegistry } from "../../status/StatusEffectRegistry.js";
import type { StatusEffect } from "../../status/StatusEffect.js";
import { ItemKind } from "../../enums/ItemKind.js";
import { ExpendableKind } from "../../enums/ExpendableKind.js";
import { ReusableKind } from "../../enums/ReusableKind.js";
import { FlaskKind } from "../../enums/FlaskKind.js";
import { DamageType } from "../../enums/DamageType.js";
import { ResourceCost } from "../../core/ResourceCost.js";
import { Modifier } from "../../modifiers/Modifier.js";
import { MeleeWeapon } from "../../weapons/MeleeWeapon.js";
import { RangedWeapon } from "../../weapons/RangedWeapon.js";
import { Catalyst } from "../../weapons/Catalyst.js";
import { Shield } from "../../weapons/Shield.js";
import { Armor } from "../equipment/Armor.js";
import { Talisman } from "../equipment/Talisman.js";
import { Ammunition } from "../equipment/Ammunition.js";
import { CrimsonFlask } from "../consumables/CrimsonFlask.js";
import { CeruleanFlask } from "../consumables/CeruleanFlask.js";
import { WondrousPhysickFlask } from "../consumables/WondrousPhysickFlask.js";
import { Bolus } from "../consumables/Bolus.js";
import { Grease } from "../consumables/Grease.js";
import { ThrowingKnife } from "../consumables/ThrowingKnife.js";
import { CuredMeatAndLiver } from "../consumables/CuredMeatAndLiver.js";
import { GlintstoneAndGravityTool } from "../consumables/GlintstoneAndGravityTool.js";
import { ThrowingPot } from "../consumables/ThrowingPot.js";
import { PerfumeConsumable } from "../consumables/PerfumeConsumable.js";
import { ReusableTool } from "../consumables/ReusableTool.js";
import { CraftingMaterial } from "../materials/CraftingMaterial.js";
import { CrystalTear } from "../materials/CrystalTear.js";
import { UpgradeMaterial } from "../materials/UpgradeMaterial.js";
import { SpiritAsh } from "../SpiritAsh.js";
import { AshOfWarItem } from "../AshOfWarItem.js";
import { KeyItem } from "../key/KeyItem.js";
import { MeleeWeaponCatalogEntry } from "./MeleeWeaponCatalogEntry.js";
import { RangedWeaponCatalogEntry } from "./RangedWeaponCatalogEntry.js";
import { CatalystCatalogEntry } from "./CatalystCatalogEntry.js";
import { ShieldCatalogEntry } from "./ShieldCatalogEntry.js";
import { ArmorCatalogEntry } from "./ArmorCatalogEntry.js";
import { TalismanCatalogEntry } from "./TalismanCatalogEntry.js";
import { AmmunitionCatalogEntry } from "./AmmunitionCatalogEntry.js";
import { FlaskCatalogEntry } from "./FlaskCatalogEntry.js";
import { CraftingMaterialCatalogEntry } from "./CraftingMaterialCatalogEntry.js";
import { CrystalTearCatalogEntry } from "./CrystalTearCatalogEntry.js";
import { UpgradeMaterialCatalogEntry } from "./UpgradeMaterialCatalogEntry.js";
import { SpiritAshCatalogEntry } from "./SpiritAshCatalogEntry.js";
import { AshOfWarCatalogEntry } from "./AshOfWarCatalogEntry.js";
import { KeyItemCatalogEntry } from "./KeyItemCatalogEntry.js";
import { ExpendableCatalogEntry } from "./ExpendableCatalogEntry.js";
import { ReusableCatalogEntry } from "./ReusableCatalogEntry.js";

/** Catalog-driven factory switching over all 16 ItemKind discriminants to construct concrete Items. */
export class ItemFactory {
  private readonly catalog: Map<string, ItemCatalogEntry> = new Map();
  private effectRegistry: StatusEffectRegistry | undefined;

  constructor() {}

  loadCatalog(entries: ItemCatalogEntry[]): void {
    this.catalog.clear();
    for (const entry of entries) {
      this.catalog.set(entry.id, entry);
    }
  }

  resolveEffectRegistry(registry: StatusEffectRegistry): void {
    this.effectRegistry = registry;
  }

  /** Looks up the catalog entry by ID and instantiates the concrete Item matching its ItemKind. */
  createItem(id: string): Item {
    const entry = this.catalog.get(id);
    if (!entry) {
      throw new Error(`Catalog item not found: ${id}`);
    }

    const base = {
      id: entry.id,
      kind: entry.kind,
      name: entry.name,
      description: entry.description,
      maxStack: entry.maxStack,
      runeValue: entry.runeValue,
    };

    switch (entry.kind) {
      case ItemKind.MELEE_WEAPON: {
        const typed = entry as MeleeWeaponCatalogEntry;
        return new MeleeWeapon({
          ...base,
          reach: typed.reach,
          canTwoHand: typed.canTwoHand,
          twoHandedStrengthMultiplier: typed.twoHandedStrengthMultiplier,
          category: typed.category,
          baseUpgradeRuneCost: typed.baseUpgradeRuneCost,
          scaling: typed.scaling,
          baseCost: typed.baseCost,
          basePhysicalDamage: typed.basePhysicalDamage,
          physicalType: typed.damageType,
        });
      }

      case ItemKind.RANGED_WEAPON: {
        const typed = entry as RangedWeaponCatalogEntry;
        return new RangedWeapon({
          ...base,
          range: typed.range,
          effectiveRange: typed.range,
          category: typed.category,
          baseUpgradeRuneCost: typed.baseUpgradeRuneCost,
          scaling: typed.scaling,
          baseCost: typed.baseCost,
          basePhysicalDamage: typed.basePhysicalDamage,
          physicalType: typed.damageType,
        });
      }

      case ItemKind.CATALYST: {
        const typed = entry as CatalystCatalogEntry;
        return new Catalyst({
          ...base,
          baseUpgradeRuneCost: typed.baseUpgradeRuneCost,
          scaling: typed.scaling,
          category: typed.category,
        });
      }

      case ItemKind.SHIELD: {
        const typed = entry as ShieldCatalogEntry;
        return new Shield({
          ...base,
          baseUpgradeRuneCost: typed.baseUpgradeRuneCost,
          category: typed.category,
          guardBoost: typed.guardBoost,
        });
      }

      case ItemKind.ARMOR: {
        const typed = entry as ArmorCatalogEntry;
        const resolvedResistances = new Map<StatusEffect, number>();
        if (this.effectRegistry) {
          for (const [statusName, value] of typed.resistance.entries()) {
            resolvedResistances.set(
              this.effectRegistry.get(statusName),
              value,
            );
          }
        }
        return new Armor({
          ...base,
          weight: typed.weight,
          slot: typed.slot,
          poise: typed.poise,
          damageNegation: new Map(typed.damageNegation),
          resistance: resolvedResistances,
        });
      }

      case ItemKind.TALISMAN: {
        const typed = entry as TalismanCatalogEntry;
        return new Talisman({
          ...base,
          weight: typed.weight,
          modifier: typed.modifier,
        });
      }

      case ItemKind.AMMUNITION: {
        const typed = entry as AmmunitionCatalogEntry;
        const applications = typed.applications
          ? [...typed.applications]
          : [];
        return new Ammunition({
          ...base,
          baseDamage: typed.baseDamage,
          category: typed.category,
          damageType: typed.damageType,
          applications,
        });
      }

      case ItemKind.FLASK: {
        const typed = entry as FlaskCatalogEntry;
        if (typed.flaskKind === FlaskKind.WONDROUS_PHYSICK) {
          return new WondrousPhysickFlask({
            ...base,
            maxCharges: typed.maxCharges,
            potencyMultiplier: typed.potencyMultiplier,
            ...(typed.baseHealAmount !== undefined
              ? { baseHealAmount: typed.baseHealAmount }
              : {}),
            ...(typed.baseFpRestoreAmount !== undefined
              ? { baseFpRestoreAmount: typed.baseFpRestoreAmount }
              : {}),
          });
        }
        return typed.flaskKind === FlaskKind.CRIMSON_FLASK ||
          typed.baseHealAmount !== undefined
          ? new CrimsonFlask(
              typed.baseHealAmount ?? 0,
              typed.maxCharges,
              typed.potencyMultiplier,
            )
          : new CeruleanFlask(
              typed.baseFpRestoreAmount ?? 0,
              typed.maxCharges,
              typed.potencyMultiplier,
            );
      }

      case ItemKind.EXPENDABLE_CONSUMABLE: {
        const typed = entry as ExpendableCatalogEntry;
        const applications = typed.applications
          ? [...typed.applications]
          : [];
        switch (typed.consumableKind) {
          case ExpendableKind.BOLUS: {
            const cures: StatusEffect[] = typed.curesStatusNames.map(
              (statusName) => {
                if (!this.effectRegistry) {
                  throw new Error(
                    "Status effect registry must be linked to resolve Bolus cures",
                  );
                }
                return this.effectRegistry.get(statusName);
              },
            );
            return new Bolus({ ...base, cures });
          }

          case ExpendableKind.GREASE: {
            const firstApp = applications[0];
            return new Grease({
              ...base,
              durationTurns: typed.durationTurns ?? 3,
              ...(firstApp ? { grantsStatus: firstApp } : {}),
            });
          }

          case ExpendableKind.THROWING_KNIFE:
            return new ThrowingKnife({
              ...base,
              scalingFactor: typed.scalingFactor ?? 0.5,
              applications,
            });

          case ExpendableKind.CURED_MEAT:
            return new CuredMeatAndLiver({
              ...base,
              durationTurns: typed.durationTurns ?? 3,
              modifier:
                typed.modifier ??
                new Modifier(typed.name, new Map(), new Map(), 3),
            });

          case ExpendableKind.GLINTSTONE_TOOL:
            return new GlintstoneAndGravityTool({
              ...base,
              projectileCount: typed.projectileCount ?? 3,
              cost: typed.cost ?? new ResourceCost(0, 10),
              applications,
            });
        }
      }

      case ItemKind.REUSABLE_CONSUMABLE: {
        const typed = entry as ReusableCatalogEntry;
        const applications = typed.applications
          ? [...typed.applications]
          : [];
        switch (typed.consumableKind) {
          case ReusableKind.THROWING_POT:
            return new ThrowingPot({
              ...base,
              containerTier: typed.containerTier ?? "Cracked Pot",
              maxCharges: typed.maxCharges ?? 1,
              cost: typed.cost,
              applications,
              requiresResting: typed.requiresResting,
            });

          case ReusableKind.PERFUME:
            return new PerfumeConsumable({
              ...base,
              areaRadius: typed.areaRadius ?? 5,
              maxCharges: typed.maxCharges ?? 1,
              cost: typed.cost,
              applications,
              requiresResting: typed.requiresResting,
            });

          case ReusableKind.REUSABLE_TOOL:
            return new ReusableTool({
              ...base,
              cooldownTurns: typed.cooldownTurns ?? 1,
              cost: typed.cost,
              applications,
              baseDamage: (typed.areaRadius ?? 5) * 8,
              damageType: DamageType.HOLY,
              requiresResting: typed.requiresResting,
            });
        }
      }

      case ItemKind.CRAFTING_MATERIAL: {
        const typed = entry as CraftingMaterialCatalogEntry;
        return new CraftingMaterial({
          ...base,
          materialKind: typed.materialKind,
          rarityTier: typed.rarityTier,
        });
      }

      case ItemKind.CRYSTAL_TEAR: {
        const typed = entry as CrystalTearCatalogEntry;
        return new CrystalTear({
          ...base,
          modifier: typed.modifier,
          tearEffect: typed.name,
        });
      }

      case ItemKind.UPGRADE_MATERIAL: {
        const typed = entry as UpgradeMaterialCatalogEntry;
        return new UpgradeMaterial({
          ...base,
          category: typed.category,
          tier: typed.tier,
          isFinal: typed.isFinal,
          trackKind: typed.trackKind,
        });
      }

      case ItemKind.SPIRIT_ASH: {
        const typed = entry as SpiritAshCatalogEntry;
        return new SpiritAsh({
          ...base,
          template: typed.template,
          summonCost: typed.summonCost,
        });
      }

      case ItemKind.ASH_OF_WAR: {
        const typed = entry as AshOfWarCatalogEntry;
        return new AshOfWarItem({
          ...base,
          grantsAffinity: typed.grantsAffinity,
          contains: typed.skill,
        });
      }

      case ItemKind.KEY_ITEM: {
        const typed = entry as KeyItemCatalogEntry;
        return new KeyItem({
          ...base,
          category: typed.category,
          runeYield: typed.runeYield,
          isRestored: typed.isRestored,
          ...(typed.modifier ? { modifier: typed.modifier } : {}),
          unlocks: typed.unlocks,
        });
      }
    }
  }
}