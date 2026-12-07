import promptSync from "prompt-sync";
import {
  Age,
  Albinauric,
  Ammunition,
  AmmunitionCatalogEntry,
  AmmunitionCategory,
  AncientDragon,
  ApotheosisDecorator,
  Armor,
  ArmorCatalogEntry,
  ArmorSlot,
  AshOfWarCatalogEntry,
  AshOfWarItem,
  AttributeName,
  BeastFactory,
  BeastVariant,
  BloodAffinityDecorator,
  Bolus,
  BreathStrategy,
  Catalyst,
  CatalystCatalogEntry,
  CatalystCategory,
  CeruleanFlask,
  CompositeStrategy,
  ConstructFactory,
  ConstructVariant,
  CraftingMaterialCatalogEntry,
  CraftingMaterialKind,
  CrimsonFlask,
  CrystalTear,
  CrystalTearCatalogEntry,
  CuredMeatAndLiver,
  DamageType,
  DamagedEvent,
  DeathBird,
  DeathBlight,
  DemiHuman,
  Demigod,
  DestinedDeath,
  DivineBeast,
  DivinityFactory,
  DivinityVariant,
  DragonFactory,
  DragonVariant,
  Dragonkin,
  EmissaryFactory,
  EmissaryTemplate,
  ExpendableCatalogEntry,
  ExpendableKind,
  Faction,
  FallenEvent,
  FireGreaseDecorator,
  FlaskCatalogEntry,
  FlaskKind,
  Frostbite,
  Giant,
  GlintstoneAndGravityTool,
  Golem,
  Grade,
  Grease,
  HeavyAttackStrategy,
  Hemorrhage,
  Human,
  Incantation,
  IncantationStrategy,
  InfusionUnlock,
  ItemFactory,
  ItemKind,
  KeyItem,
  KeyItemCatalogEntry,
  KeyItemCategory,
  LightAttackStrategy,
  Madness,
  MajorStructure,
  MeleeWeapon,
  MeleeWeaponCatalogEntry,
  MeleeWeaponCategory,
  Misbegotten,
  Modifier,
  MortalFactory,
  MortalVariant,
  Omen,
  OuterGod,
  OuterGodAvatarDecorator,
  PerfumeConsumable,
  Poison,
  PoiseBrokenEvent,
  Puppet,
  RangedWeapon,
  RangedWeaponCatalogEntry,
  RangedWeaponCategory,
  RecipeUnlock,
  Region,
  ResourceCost,
  ReusableCatalogEntry,
  ReusableKind,
  ReusableTool,
  ScalingProfile,
  ScarletRot,
  SeededRandomGenerator,
  Shield,
  ShieldCatalogEntry,
  ShieldCategory,
  Skeleton,
  Skill,
  Sleep,
  SomberForgeTrack,
  Sorcery,
  SorceryStrategy,
  SpiritAsh,
  SpiritAshCatalogEntry,
  SpiritFactory,
  SpiritTemplate,
  StandardForgeTrack,
  StateChangedEvent,
  StatusApplication,
  StatusEffectRegistry,
  StockUnlock,
  Talisman,
  TalismanCatalogEntry,
  ThrowingKnife,
  ThrowingPot,
  TrackKind,
  UndeadFactory,
  UndeadVariant,
  Union,
  UpgradeCategory,
  UpgradeMaterial,
  UpgradeMaterialCatalogEntry,
  WeaponArtStrategy,
  WeightedOption,
  Wildlife,
  WondrousPhysickFlask,
  World,
  type BeingEvent,
  type BeingObserver,
  type Combatant,
} from "./index.js";
import type { Unlockable } from "./items/unlocks/Unlockable.js";
import type { Consumable } from "./items/consumables/Consumable.js";
import type { CombatStrategy } from "./strategies/CombatStrategy.js";
import { WeaponAttackCommand } from "./combat/WeaponAttackCommand.js";
import { DamagePacket } from "./damage/DamagePacket.js";

const prompt = promptSync({ sigint: true });

// ============================================================================
// CINEMATIC COMBAT TELEMETRY (OBSERVER PATTERN)
// ============================================================================
class CinematicChronicleObserver implements BeingObserver {
  private readonly lastHpByEntity = new WeakMap<Combatant, number>();

  registerEntity(entity: Combatant): void {
    this.lastHpByEntity.set(entity, entity.vitals.currentHp);
  }

  update(subject: Combatant, event: BeingEvent): void {
    if (event instanceof DamagedEvent) {
      const prevHp =
        this.lastHpByEntity.get(subject) ?? subject.vitals.maxHp;
      const actualHpLost = Math.max(0, prevHp - subject.vitals.currentHp);
      this.lastHpByEntity.set(subject, subject.vitals.currentHp);

      const breakdown = [...event.packet.damages.entries()]
        .map(([type, dmg]) => `${DamageType[type]}: ${dmg}`)
        .join(" | ");

      const statusList =
        event.packet.statusApplications.length > 0
          ? event.packet.statusApplications
              .map((s) => `${s.effect.name} (+${s.buildupAmount})`)
              .join(", ")
          : "None";

      const godSlayingTag = event.packet.godSlaying ? "⚡ [GOD-SLAYING]" : "🛡️ [MORTAL]";

      console.log(`   ⚔️  ${subject.name} took ${actualHpLost} actual damage (Raw: ${event.packet.totalDamage}) ${godSlayingTag}`);
      console.log(`       ├─ Damage Breakdown: [${breakdown || "0"}] | Poise: -${event.packet.poiseDamage}`);
      console.log(`       ├─ Applied Statuses: ${statusList}`);
      console.log(`       └─ Vitals: HP ${subject.vitals.currentHp}/${subject.vitals.maxHp} | Poise ${subject.vitals.currentPoise}/${subject.vitals.maxPoise}`);
    } else if (event instanceof PoiseBrokenEvent) {
      console.log(`   💥 [POISE BROKEN] ${subject.name} was staggered and is vulnerable!`);
    } else if (event instanceof StateChangedEvent) {
      console.log(
        `   🔄 [STATE] ${subject.name}: ${event.from.constructor.name} ➔ ${event.to.constructor.name}`,
      );
    } else if (event instanceof FallenEvent) {
      console.log(`   💀 [DEFEATED] ${subject.name} fell! Cause: ${event.cause}`);
    }
  }
}

function logBanner(title: string, subtitle?: string): void {
  console.log("\n╔══════════════════════════════════════════════════════════════════════════╗");
  console.log(`║ ${title.padEnd(72)} ║`);
  if (subtitle) {
    console.log(`║ ${subtitle.padEnd(72)} ║`);
  }
  console.log("╚══════════════════════════════════════════════════════════════════════════╝");
}

function logSystemAlert(bannerText: string): void {
  console.log(`\n   ✨ ══════════════════════════════════════════════════════════════ ✨`);
  console.log(`                      ${bannerText}`);
  console.log(`   ✨ ══════════════════════════════════════════════════════════════ ✨\n`);
}

function useConsumableAndApply(
  consumable: Consumable,
  actor: Combatant,
  target: Combatant,
): void {
  for (const effect of consumable.use(actor, target)) {
    effect.apply(actor, target);
  }
}

function multiplyBaseAttributes(combatant: Combatant, multiplier: number): void {
  const attributes = combatant.core.baseAttributes;
  attributes.vigor = Math.floor(attributes.vigor * multiplier);
  attributes.mind = Math.floor(attributes.mind * multiplier);
  attributes.endurance = Math.floor(attributes.endurance * multiplier);
  attributes.strength = Math.floor(attributes.strength * multiplier);
  attributes.dexterity = Math.floor(attributes.dexterity * multiplier);
  attributes.intelligence = Math.floor(attributes.intelligence * multiplier);
  attributes.faith = Math.floor(attributes.faith * multiplier);
  attributes.arcane = Math.floor(attributes.arcane * multiplier);
}

function runDuelWithTelemetry(
  hero: Combatant,
  boss: Combatant,
  observer: CinematicChronicleObserver,
  maxTurns: number,
  onMidFight?: (turn: number, currentBoss: Combatant) => Combatant,
  allies: readonly Combatant[] = [],
): { winner: Combatant | null; finalHero: Combatant; finalBoss: Combatant } {
  observer.registerEntity(hero.core);
  observer.registerEntity(boss.core);
  allies.forEach((ally) => observer.registerEntity(ally.core));

  let activeHero = hero;
  let activeBoss = boss;

  for (let turn = 1; turn <= maxTurns; turn++) {
    if (activeHero.vitals.currentHp <= 0 || activeBoss.vitals.currentHp <= 0) {
      break;
    }

    console.log(`\n─── Turn ${turn} ───────────────────────────────────────────────────────────`);
    activeHero.executeTurn(activeBoss);

    if (onMidFight) {
      activeBoss = onMidFight(turn, activeBoss);
      observer.registerEntity(activeBoss.core);
    }

    for (const ally of allies) {
      if (ally.vitals.currentHp <= 0 || activeBoss.vitals.currentHp <= 0) {
        break;
      }
      ally.executeTurn(activeBoss);
    }

    if (activeBoss.vitals.currentHp > 0 && activeHero.vitals.currentHp > 0) {
      activeBoss.executeTurn(activeHero);
    }
  }

  const winner =
    activeHero.vitals.currentHp > 0 && activeBoss.vitals.currentHp <= 0
      ? activeHero
      : activeBoss.vitals.currentHp > 0 && activeHero.vitals.currentHp <= 0
        ? activeBoss
        : null;

  return { winner, finalHero: activeHero, finalBoss: activeBoss };
}

// ============================================================================
// FULL ELDEN RING LORE SIMULATION
// ============================================================================
function runUltraChronicle(interactive: boolean): void {
  const observer = new CinematicChronicleObserver();
  const rng = new SeededRandomGenerator(20220225);

  const step = (msg: string) => {
    if (interactive) {
      prompt(`\n[ENTER] ${msg}`);
    }
  };

  // ==========================================================================
  // PROLOGUE: REGISTER ALL 8 STATUS EFFECTS AND LOAD THE 16 ITEM KINDS
  // ==========================================================================
  logBanner(
    "PROLOGUE: COSMIC LAWS AND THE LANDS BETWEEN CATALOG",
    "Testing StatusEffectRegistry (8 effects) and ItemFactory (16 ItemKinds)",
  );

  const statusRegistry = new StatusEffectRegistry();
  const hemorrhage = new Hemorrhage();
  const frostbite = new Frostbite();
  const poison = new Poison();
  const scarletRot = new ScarletRot();
  const destinedDeath = new DestinedDeath();
  const madness = new Madness();
  const sleep = new Sleep();
  const deathBlight = new DeathBlight();

  [
    hemorrhage,
    frostbite,
    poison,
    scarletRot,
    destinedDeath,
    madness,
    sleep,
    deathBlight,
  ].forEach((s) => statusRegistry.register(s));

  const itemFactory = new ItemFactory();
  itemFactory.resolveEffectRegistry(statusRegistry);

  const mimicTemplate = new SpiritTemplate(
    "mimic-tear",
    "Mimic Tear +10",
    750,
    new Human().baseAttributes,
    [new WeightedOption(1, new LightAttackStrategy(1.0))],
  );

  itemFactory.loadCatalog([
    // 1. MELEE_WEAPON
    new MeleeWeaponCatalogEntry({
      id: "rivers-of-blood",
      kind: ItemKind.MELEE_WEAPON,
      name: "Rivers of Blood",
      description: "Okina's cursed katana.",
      maxStack: 1,
      runeValue: 8000,
      baseUpgradeRuneCost: 400,
      trackKind: TrackKind.SOMBER,
      category: MeleeWeaponCategory.KATANA,
      damageType: DamageType.SLASH,
      basePhysicalDamage: 120,
      reach: 2.3,
      canTwoHand: true,
      twoHandedStrengthMultiplier: 1.5,
      scaling: new ScalingProfile(
        new Map([
          [AttributeName.DEXTERITY, Grade.B],
          [AttributeName.ARCANE, Grade.D],
        ]),
      ),
      baseCost: new ResourceCost(12, 0),
    }),
    new MeleeWeaponCatalogEntry({
      id: "hand-of-malenia",
      kind: ItemKind.MELEE_WEAPON,
      name: "Hand of Malenia",
      description: "Katana dourada de Malenia, Blade of Miquella.",
      maxStack: 1,
      runeValue: 20000,
      baseUpgradeRuneCost: 500,
      trackKind: TrackKind.SOMBER,
      category: MeleeWeaponCategory.KATANA,
      damageType: DamageType.SLASH,
      basePhysicalDamage: 155,
      reach: 2.8,
      canTwoHand: true,
      twoHandedStrengthMultiplier: 1.5,
      scaling: new ScalingProfile(
        new Map([
          [AttributeName.STRENGTH, Grade.E],
          [AttributeName.DEXTERITY, Grade.B],
        ]),
      ),
      baseCost: new ResourceCost(18, 0),
    }),
    // 2. RANGED_WEAPON
    new RangedWeaponCatalogEntry({
      id: "lion-greatbow",
      kind: ItemKind.RANGED_WEAPON,
      name: "Lion Greatbow",
      description: "A colossal bow used by General Radahn.",
      maxStack: 1,
      runeValue: 12000,
      baseUpgradeRuneCost: 500,
      trackKind: TrackKind.SOMBER,
      category: RangedWeaponCategory.GREATBOW,
      damageType: DamageType.PIERCE,
      basePhysicalDamage: 145,
      range: 60,
      scaling: new ScalingProfile(
        new Map([
          [AttributeName.STRENGTH, Grade.C],
          [AttributeName.DEXTERITY, Grade.C],
        ]),
      ),
      baseCost: new ResourceCost(18, 0),
    }),
    // 3. CATALYST
    new CatalystCatalogEntry({
      id: "erdtree-seal",
      kind: ItemKind.CATALYST,
      name: "Erdtree Seal",
      description: "The Golden Order's weightless sacred seal.",
      maxStack: 1,
      runeValue: 6000,
      baseUpgradeRuneCost: 450,
      trackKind: TrackKind.SOMBER,
      category: CatalystCategory.SACRED_SEAL,
      scaling: new ScalingProfile(new Map([[AttributeName.FAITH, Grade.S]])),
    }),
    // 4. SHIELD
    new ShieldCatalogEntry({
      id: "fingerprint-shield",
      kind: ItemKind.SHIELD,
      name: "Fingerprint Stone Shield",
      description: "A tombstone engraved with the Three Fingers' marks.",
      maxStack: 1,
      runeValue: 9000,
      baseUpgradeRuneCost: 300,
      trackKind: TrackKind.STANDARD,
      category: ShieldCategory.GREATSHIELD,
      guardBoost: 86,
    }),
    // 5. ARMOR
    new ArmorCatalogEntry({
      id: "maliketh-armor",
      kind: ItemKind.ARMOR,
      name: "Maliketh's Armor",
      description: "Black armor inlaid with gold.",
      maxStack: 1,
      runeValue: 4000,
      weight: 14.5,
      slot: ArmorSlot.CHEST,
      poise: 32,
      damageNegation: new Map([
        [DamageType.HOLY, 16.5],
        [DamageType.SLASH, 14.0],
      ]),
      resistance: new Map([
        ["Destined Death", 45],
        ["Scarlet Rot", 35],
      ]),
    }),
    // 6. TALISMAN
    new TalismanCatalogEntry({
      id: "lord-of-blood-exultation",
      kind: ItemKind.TALISMAN,
      name: "Lord of Blood's Exultation",
      description: "Increases attack power when blood loss occurs nearby.",
      maxStack: 1,
      runeValue: 5000,
      weight: 0.9,
      modifier: new Modifier(
        "Lord of Blood's Exultation",
        new Map([
          [AttributeName.DEXTERITY, 8],
          [AttributeName.ARCANE, 8],
        ]),
        new Map(),
      ),
    }),
    // 7. AMMUNITION
    new AmmunitionCatalogEntry({
      id: "radahn-spear",
      kind: ItemKind.AMMUNITION,
      name: "Radahn's Spear",
      description: "A great arrow imbued with gravity.",
      maxStack: 99,
      runeValue: 800,
      baseDamage: 65,
      category: AmmunitionCategory.GREATARROW,
      damageType: DamageType.PIERCE,
      applications: [],
    }),
    // 8. FLASK (Wondrous Physick)
    new FlaskCatalogEntry({
      id: "wondrous-physick",
      kind: ItemKind.FLASK,
      name: "Flask of Wondrous Physick",
      description: "A flask of crystalized tears.",
      maxStack: 1,
      runeValue: 0,
      flaskKind: FlaskKind.WONDROUS_PHYSICK,
      maxCharges: 1,
      potencyMultiplier: 1.0,
      baseHealAmount: 500,
      baseFpRestoreAmount: 100,
    }),
    // 9. EXPENDABLE_CONSUMABLE (Bolus, Grease, ThrowingKnife, CuredMeat, GlintstoneTool)
    new ExpendableCatalogEntry({
      id: "preserving-boluses",
      kind: ItemKind.EXPENDABLE_CONSUMABLE,
      name: "Preserving Boluses",
      description: "Cures Scarlet Rot.",
      maxStack: 10,
      runeValue: 200,
      consumableKind: ExpendableKind.BOLUS,
      curesStatusNames: ["Scarlet Rot", "Poison"],
      applications: [],
    }),
    new ExpendableCatalogEntry({
      id: "blood-grease",
      kind: ItemKind.EXPENDABLE_CONSUMABLE,
      name: "Blood Grease",
      description: "Adds Hemorrhage buildup to the weapon.",
      maxStack: 10,
      runeValue: 150,
      consumableKind: ExpendableKind.GREASE,
      curesStatusNames: [],
      applications: [new StatusApplication(hemorrhage, 35)],
      durationTurns: 4,
    }),
    new ExpendableCatalogEntry({
      id: "kukri",
      kind: ItemKind.EXPENDABLE_CONSUMABLE,
      name: "Kukri",
      description: "A heavy throwing knife that causes blood loss.",
      maxStack: 30,
      runeValue: 60,
      consumableKind: ExpendableKind.THROWING_KNIFE,
      curesStatusNames: [],
      applications: [new StatusApplication(hemorrhage, 45)],
      scalingFactor: 0.75,
    }),
    new ExpendableCatalogEntry({
      id: "boiled-crab",
      kind: ItemKind.EXPENDABLE_CONSUMABLE,
      name: "Boiled Crab",
      description: "Cooked crab sold by Blackguard Boggart.",
      maxStack: 10,
      runeValue: 600,
      consumableKind: ExpendableKind.CURED_MEAT,
      curesStatusNames: [],
      applications: [],
      durationTurns: 4,
      modifier: new Modifier(
        "Boiled Crab",
        new Map([[AttributeName.ENDURANCE, 10]]),
        new Map(),
        4,
      ),
    }),
    new ExpendableCatalogEntry({
      id: "cuckoo-glintstone",
      kind: ItemKind.EXPENDABLE_CONSUMABLE,
      name: "Cuckoo Glintstone",
      description: "A magical shard from Raya Lucaria.",
      maxStack: 10,
      runeValue: 300,
      consumableKind: ExpendableKind.GLINTSTONE_TOOL,
      curesStatusNames: [],
      applications: [new StatusApplication(frostbite, 30)],
      projectileCount: 3,
      cost: new ResourceCost(0, 12),
    }),
    // 10. REUSABLE_CONSUMABLE (ThrowingPot, Perfume, ReusableTool)
    new ReusableCatalogEntry({
      id: "rot-pot",
      kind: ItemKind.REUSABLE_CONSUMABLE,
      name: "Rot Pot",
      description: "A cracked pot filled with Aeonian rot.",
      maxStack: 10,
      runeValue: 400,
      consumableKind: ReusableKind.THROWING_POT,
      cost: new ResourceCost(10, 0),
      applications: [new StatusApplication(scarletRot, 95)],
      containerTier: "Cracked Pot",
      maxCharges: 3,
      requiresResting: true,
    }),
    new ReusableCatalogEntry({
      id: "spark-aromatic",
      kind: ItemKind.REUSABLE_CONSUMABLE,
      name: "Spark Aromatic",
      description: "Perfume explosivo dos Perfumistas de Leyndell.",
      maxStack: 10,
      runeValue: 500,
      consumableKind: ReusableKind.PERFUME,
      cost: new ResourceCost(8, 15),
      applications: [new StatusApplication(poison, 40)],
      areaRadius: 6,
      maxCharges: 2,
      requiresResting: true,
    }),
    new ReusableCatalogEntry({
      id: "regal-omen-bairn",
      kind: ItemKind.REUSABLE_CONSUMABLE,
      name: "Regal Omen Bairn",
      description: "Morgott's effigy, which releases vengeful spirits.",
      maxStack: 1,
      runeValue: 3000,
      consumableKind: ReusableKind.REUSABLE_TOOL,
      cost: new ResourceCost(5, 25),
      applications: [new StatusApplication(destinedDeath, 35)],
      cooldownTurns: 2,
      areaRadius: 8,
      requiresResting: false,
    }),
    // 11. CRAFTING_MATERIAL
    new CraftingMaterialCatalogEntry({
      id: "aeonian-butterfly",
      kind: ItemKind.CRAFTING_MATERIAL,
      name: "Aeonian Butterfly",
      description: "A butterfly born from the Goddess of Rot's flower.",
      maxStack: 99,
      runeValue: 150,
      materialKind: CraftingMaterialKind.FAUNA,
      rarityTier: 3,
    }),
    // 12. CRYSTAL_TEAR
    new CrystalTearCatalogEntry({
      id: "thorny-cracked-tear",
      kind: ItemKind.CRYSTAL_TEAR,
      name: "Thorny Cracked Tear",
      description: "A tear that boosts offensive momentum.",
      maxStack: 1,
      runeValue: 0,
      modifier: new Modifier(
        "Thorny Cracked Tear",
        new Map([
          [AttributeName.STRENGTH, 10],
          [AttributeName.DEXTERITY, 10],
        ]),
        new Map(),
        5,
      ),
    }),
    // 13. UPGRADE_MATERIAL
    new UpgradeMaterialCatalogEntry({
      id: "somber-ancient-stone",
      kind: ItemKind.UPGRADE_MATERIAL,
      name: "Somber Ancient Dragon Smithing Stone",
      description: "A Placidusax scale that distorts time to slay gods.",
      maxStack: 99,
      runeValue: 5000,
      category: UpgradeCategory.SMITHING_STONE,
      tier: 10,
      isFinal: true,
      trackKind: TrackKind.SOMBER,
    }),
    // 14. SPIRIT_ASH
    new SpiritAshCatalogEntry({
      id: "mimic-tear-ash",
      kind: ItemKind.SPIRIT_ASH,
      name: "Mimic Tear Ashes",
      description: "Ashes of Nokron's mimic tear.",
      maxStack: 1,
      runeValue: 6000,
      template: mimicTemplate,
      summonCost: new ResourceCost(0, 45),
    }),
    // 15. ASH_OF_WAR
    new AshOfWarCatalogEntry({
      id: "aow-seppuku",
      kind: ItemKind.ASH_OF_WAR,
      name: "Ash of War: Seppuku",
      description: "A forbidden art from the Land of Reeds.",
      maxStack: 1,
      runeValue: 2500,
      grantsAffinity: "Blood",
      skill: new Skill("Seppuku", 1.85, new ResourceCost(15, 20), [
        new StatusApplication(hemorrhage, 85),
      ]),
    }),
    // 16. KEY_ITEM
    new KeyItemCatalogEntry({
      id: "radahn-great-rune",
      kind: ItemKind.KEY_ITEM,
      name: "Radahn's Great Rune",
      description: "A Great Rune that burns to resist rot.",
      maxStack: 1,
      runeValue: 0,
      category: KeyItemCategory.GREAT_RUNE,
      runeYield: 40000,
      isRestored: true,
      modifier: new Modifier(
        "Radahn's Great Rune",
        new Map([
          [AttributeName.VIGOR, 8],
          [AttributeName.MIND, 8],
          [AttributeName.ENDURANCE, 8],
        ]),
        new Map(),
      ),
      unlocks: [
        new RecipeUnlock("rot-pot-recipe"),
        new InfusionUnlock("Blood"),
        new StockUnlock("preserving-boluses"),
      ],
    }),
  ]);

  // Instantiate and validate all 16 ItemFactory kinds.
  const catalogIds = [
    "rivers-of-blood",
    "hand-of-malenia",
    "lion-greatbow",
    "erdtree-seal",
    "fingerprint-shield",
    "maliketh-armor",
    "lord-of-blood-exultation",
    "radahn-spear",
    "wondrous-physick",
    "preserving-boluses",
    "blood-grease",
    "kukri",
    "boiled-crab",
    "cuckoo-glintstone",
    "rot-pot",
    "spark-aromatic",
    "regal-omen-bairn",
    "aeonian-butterfly",
    "thorny-cracked-tear",
    "somber-ancient-stone",
    "mimic-tear-ash",
    "aow-seppuku",
    "radahn-great-rune",
  ];
  const createdItems = catalogIds.map((id) => itemFactory.createItem(id));
  console.log(`✅ StatusEffectRegistry: ${statusRegistry.effects.size}/8 effects registered.`);
  console.log(`✅ ItemFactory: ${createdItems.length} items instantiated across all 16 ItemKinds!`);

  step("Continue to Act I: The Age of the Erdtree");

  // ==========================================================================
  // ACT I: COSMOLOGY, OUTER GODS, EMPYREANS, AND THE GOLDEN ORDER
  // ==========================================================================
  logBanner(
    "ACT I: THE AGE OF THE ERDTREE AND THE GOLDEN ORDER",
    "World Singleton, Age, Union, OuterGod, EmpyreanRole, and Emissary",
  );

  const limgrave = new Region("Limgrave", "Temperate Hills", 1, new MajorStructure("Stormveil Castle", "Legacy Dungeon", true));
  const liurnia = new Region("Liurnia of the Lakes", "Mist-Shrouded Marsh", 2, new MajorStructure("Raya Lucaria Academy", "Legacy Dungeon", true));
  const caelid = new Region("Caelid", "Scarlet Wasteland", 3, new MajorStructure("Redmane Castle", "Fortress", true));
  const altus = new Region("Altus Plateau", "Golden Plains", 4, new MajorStructure("Leyndell, Royal Capital", "Capital", true));
  const mountaintops = new Region("Mountaintops of the Giants", "Frozen Peaks", 5, new MajorStructure("Forge of the Giants", "Sacred Forge", true));

  const divinityFactory = new DivinityFactory();
  const beastFactory = new BeastFactory();
  const emissaryFactory = new EmissaryFactory();
  const mortalFactory = new MortalFactory();
  const dragonFactory = new DragonFactory();
  const undeadFactory = new UndeadFactory();
  const constructFactory = new ConstructFactory();
  const spiritFactory = new SpiritFactory();

  const greaterWill = divinityFactory.createBeing(DivinityVariant.OUTER_GOD) as OuterGod;
  greaterWill.name = "The Greater Will";
  greaterWill.domain = "Golden Order";

  const frenziedFlame = divinityFactory.createBeing(DivinityVariant.OUTER_GOD) as OuterGod;
  frenziedFlame.name = "Outer God of Frenzied Flame";
  frenziedFlame.domain = "Chaos & Melting of All That Divides";
  frenziedFlame.governedStatus = madness;

  const darkMoon = divinityFactory.createBeing(DivinityVariant.OUTER_GOD) as OuterGod;
  darkMoon.name = "The Dark Moon";
  darkMoon.domain = "Cold Stars and Wisdom";
  darkMoon.governedStatus = frostbite;

  const marika = divinityFactory.createBeing(DivinityVariant.DEMIGOD) as Demigod;
  marika.name = "Queen Marika the Eternal";
  marika.domain = "Vessel of the Elden Ring";

  const radagon = divinityFactory.createBeing(DivinityVariant.DEMIGOD) as Demigod;
  radagon.name = "Radagon of the Golden Order";
  radagon.domain = "Fundamentalism";

  const maliketh = beastFactory.createBeing(BeastVariant.DIVINE_BEAST) as DivineBeast;
  maliketh.name = "Maliketh, the Black Blade";
  maliketh.tempestElement = DamageType.HOLY;

  const blaidd = beastFactory.createBeing(BeastVariant.DIVINE_BEAST) as DivineBeast;
  blaidd.name = "Blaidd, Half-Wolf";
  blaidd.tempestElement = DamageType.MAGIC;

  greaterWill.chooseEmpyrean(marika, maliketh);
  const goldenUnion = new Union("Sacred Union of Marika & Radagon", marika, radagon);
  const ageOfErdtree = new Age("Age of the Erdtree", "Golden Order", marika, altus, goldenUnion, greaterWill);
  World.instance.proclaimNewAge(ageOfErdtree);
  for (const region of [limgrave, liurnia, caelid, altus, mountaintops]) {
    World.instance.registerRegion(region);
  }

  const twoFingers = emissaryFactory.createBeing(
    new EmissaryTemplate("two-fingers", "Two Fingers", "Guide the Empyreans", greaterWill),
  );
  marika.attach(twoFingers);

  console.log(`\n👁️  Observer demonstration: divine response to a vessel's combat events.`);
  const observerVessel = mortalFactory.createBeing(MortalVariant.HUMAN) as Human;
  observerVessel.name = "Observer Demonstration Vessel";
  observerVessel.vitals.maxHp = 100;
  observerVessel.vitals.currentHp = 100;
  observerVessel.vitals.maxPoise = 20;
  observerVessel.vitals.currentPoise = 20;
  greaterWill.chooseEmpyrean(observerVessel, maliketh);
  observerVessel.attach(twoFingers);
  const firstTransmission = twoFingers.transmissions.length;

  observerVessel.receiveDamage(
    new DamagePacket(new Map([[DamageType.STANDARD, 50]]), [], 20),
  );
  console.log(
    `   🌌 At ${observerVessel.vitals.currentHp}/${observerVessel.vitals.maxHp} HP, the Outer God manifests influence: FAITH ${observerVessel.effectiveAttributes.faith}.`,
  );
  observerVessel.receiveDamage(
    new DamagePacket(new Map([[DamageType.STANDARD, 50]])),
  );
  for (const transmission of twoFingers.transmissions.slice(firstTransmission)) {
    console.log(`   🗣️  ${transmission}`);
  }
  console.log(
    `   ✨ Outer God influence modifiers after the vessel falls: ${observerVessel.activeModifiers.length}.`,
  );

  console.log(`🌍 Current Age: ${World.instance.currentAge?.name} | Sovereign: ${marika.name}`);
  console.log(`🐺 Bound Shadow: ${marika.empyreanRole?.shadow.name} | Emissary: ${twoFingers.name}`);
  console.log(`🗺️  Regions: ${World.instance.regions.map((region) => region.name).join(" ➔ ")}`);

  step("Continue to Act II: Divine Immunity and Hewg's Forge");

  // ==========================================================================
  // ACT II: DIVINE IMMUNITY VS. GOD-SLAYING FORGE (STATE PATTERN)
  // ==========================================================================
  logBanner(
    "ACT II: HEWG'S SECRET — MORTAL WEAPONS VS. GOD-SLAYING WEAPONS",
    "Testing mortal-damage immunity and a +10 Somber weapon against Demigods",
  );

  const tarnishedFaction = new Faction("Tarnished");
  const demigodFaction = new Faction("Shardbearers", [tarnishedFaction]);
  tarnishedFaction.addHostile(demigodFaction);

  const tarnished = mortalFactory.createBeing(MortalVariant.HUMAN) as Human;
  tarnished.name = "Tarnished of No Renown";
  tarnished.origin = "Land of Reeds";
  tarnished.isTarnished = true;
  tarnished.graceSight = true;
  tarnished.faction = tarnishedFaction;
  tarnished.baseAttributes.vigor = 50;
  tarnished.baseAttributes.mind = 35;
  tarnished.baseAttributes.endurance = 40;
  tarnished.baseAttributes.strength = 35;
  tarnished.baseAttributes.dexterity = 55;
  tarnished.baseAttributes.intelligence = 30;
  tarnished.baseAttributes.faith = 35;
  tarnished.baseAttributes.arcane = 50;
  tarnished.vitals.maxHp = 1600;
  tarnished.vitals.currentHp = 1600;
  tarnished.vitals.maxFp = 200;
  tarnished.vitals.currentFp = 200;
  tarnished.vitals.maxStamina = 160;
  tarnished.vitals.currentStamina = 160;
  tarnished.wallet.add(250000);
  tarnished.attach(observer);

  // Unlock recipes, infusions, and merchant stock through a KeyItem
  const radahnRune = itemFactory.createItem("radahn-great-rune") as KeyItem;
  tarnished.inventory.add(radahnRune, 1);
  radahnRune.unlocks.forEach((u: Unlockable) => u.unlockFor(tarnished));
  console.log(`🔑 Great Rune activated! Unlocks:`);
  console.log(`   - Recipes: ${tarnished.unlockedRecipes.join(", ")}`);
  console.log(`   - Infusions: ${tarnished.unlockedInfusions.join(", ")}`);
  console.log(`   - Merchant Stock: ${tarnished.unlockedStock.join(", ")}`);

  // Divine target for the forging test: Godrick / Shardbearer.
  const shardbearer = divinityFactory.createBeing(DivinityVariant.DEMIGOD) as Demigod;
  shardbearer.name = "Godrick the Grafted (Shardbearer)";
  shardbearer.faction = demigodFaction;
  shardbearer.vitals.maxHp = 1200;
  shardbearer.vitals.currentHp = 1200;
  shardbearer.vitals.maxPoise = 60;
  shardbearer.vitals.currentPoise = 60;
  shardbearer.attach(observer);
  observer.registerEntity(shardbearer);

  const katana = itemFactory.createItem("rivers-of-blood") as MeleeWeapon;
  const seppukuItem = itemFactory.createItem("aow-seppuku") as AshOfWarItem;
  const forgedKatana = new MeleeWeapon({
    id: katana.id,
    kind: katana.kind,
    name: katana.name,
    description: katana.description,
    maxStack: 1,
    runeValue: 8000,
    reach: katana.reach,
    canTwoHand: true,
    twoHandedStrengthMultiplier: 1.5,
    category: MeleeWeaponCategory.KATANA,
    track: new SomberForgeTrack(),
    baseUpgradeRuneCost: 300,
    scaling: katana.scaling,
    baseCost: katana.baseCost,
    basePhysicalDamage: 130,
    equips: seppukuItem.skill,
  });

  // 1. Attack BEFORE max forging (MortalForgedState -> godSlaying = false)
  console.log(`\n1️⃣  Strike with ${forgedKatana.name} +0 (${forgedKatana.upgradeState.constructor.name}):`);
  const mortalPacket = forgedKatana.calculateDamage(tarnished.effectiveAttributes);
  const shardbearerHpBeforeMortalHit = shardbearer.vitals.currentHp;
  shardbearer.receiveDamage(mortalPacket);
  console.log(
    `   🛡️  Mortal damage (${mortalPacket.totalDamage}) nullified; Demigod HP: ${shardbearer.vitals.currentHp}/${shardbearer.vitals.maxHp} (before ${shardbearerHpBeforeMortalHit}).`,
  );

  // 2. Forge to +10 with a Somber Ancient Dragon Smithing Stone (GodSlayingState -> godSlaying = true)
  for (let tier = 1; tier <= 10; tier++) {
    const stone = new UpgradeMaterial({
      id: `somber-${tier}`,
      kind: ItemKind.UPGRADE_MATERIAL,
      name: tier === 10 ? "Somber Ancient Dragon Smithing Stone" : `Somber Smithing Stone [${tier}]`,
      description: "A somber smithing stone.",
      maxStack: 99,
      runeValue: 100 * tier,
      category: UpgradeCategory.SMITHING_STONE,
      tier,
      isFinal: tier === 10,
      trackKind: TrackKind.SOMBER,
    });
    tarnished.inventory.add(stone, 1);
    stone.enhance(forgedKatana, tarnished);
  }

  console.log(`\n2️⃣  Strike after Smithing Master Hewg forges ${forgedKatana.name} to +10 (${forgedKatana.upgradeState.constructor.name}):`);
  const godSlayingPacket = forgedKatana.calculateDamage(tarnished.effectiveAttributes);
  shardbearer.receiveDamage(godSlayingPacket);

  step("Continue to Act III: All Lineages of the Lands Between");

  // ==========================================================================
  // ACT III: LINEAGES (ALL 8 FACTORIES AND ALL 8 STATUS EFFECTS)
  // ==========================================================================
  logBanner(
    "ACT III: LINEAGES OF THE LANDS BETWEEN AND THE 8 STATUS EFFECTS",
    "Lineage variants, Skeleton reanimation, and status procs and ticks",
  );

  // Instantiate variants from the Mortal, Dragon, Undead, Construct, and Beast factories
  const giant = mortalFactory.createBeing(MortalVariant.GIANT) as Giant;
  giant.name = "Fire Giant";
  const demiHuman = mortalFactory.createBeing(MortalVariant.DEMI_HUMAN) as DemiHuman;
  demiHuman.name = "Demi-Human Queen Margot";
  const omen = mortalFactory.createBeing(MortalVariant.OMEN) as Omen;
  omen.name = "Mohg, Lord of Blood";
  const misbegotten = mortalFactory.createBeing(MortalVariant.MISBEGOTTEN) as Misbegotten;
  misbegotten.name = "Leonine Misbegotten";

  const fortissax = dragonFactory.createBeing(DragonVariant.ANCIENT_DRAGON) as AncientDragon;
  fortissax.name = "Lichdragon Fortissax";
  fortissax.lightningColor = "Death Lightning";
  fortissax.vitals.maxFp = 100;
  fortissax.vitals.currentFp = 100;
  const dragonkin = dragonFactory.createBeing(DragonVariant.DRAGONKIN) as Dragonkin;
  dragonkin.name = "Dragonkin Soldier of Nokstella";

  const skeleton = undeadFactory.createBeing(UndeadVariant.SKELETON) as Skeleton;
  skeleton.name = "Tibia Mariner's Skeleton";
  skeleton.canReanimate = true;
  skeleton.reanimationTimer = 1;
  skeleton.vitals.maxHp = 100;
  skeleton.vitals.currentHp = 30;
  skeleton.attach(observer);
  observer.registerEntity(skeleton);

  const deathBird = undeadFactory.createBeing(UndeadVariant.DEATH_BIRD) as DeathBird;
  deathBird.name = "Death Rite Bird";

  const albinauric = constructFactory.createBeing(ConstructVariant.ALBINAURIC) as Albinauric;
  albinauric.name = "Albus the Albinauric";
  const golem = constructFactory.createBeing(ConstructVariant.GOLEM) as Golem;
  golem.name = "Guardian Golem";
  const puppet = constructFactory.createBeing(ConstructVariant.PUPPET) as Puppet;
  puppet.name = "Dolores the Sleeping Arrow Puppet";

  const wolf = beastFactory.createBeing(BeastVariant.WILDLIFE) as Wildlife;
  wolf.name = "Red Wolf of Radagon";

  console.log(`🧬 Lineages created through factories:`);
  console.log(`   • Mortals: ${giant.name}, ${demiHuman.name}, ${omen.name}, ${misbegotten.name}`);
  console.log(`   • Dragons: ${fortissax.name}, ${dragonkin.name}`);
  console.log(`   • Undead: ${skeleton.name}, ${deathBird.name}`);
  console.log(`   • Constructs: ${albinauric.name}, ${golem.name}, ${puppet.name}`);
  console.log(`   • Beasts: ${wolf.name}`);

  // Test Skeleton reanimation with the Dragon's BreathStrategy
  console.log(`\n🐉 ${fortissax.name} unleashes a breath attack against ${skeleton.name}:`);
  fortissax.combatStrategy = new BreathStrategy();
  fortissax.executeTurn(skeleton);
  if (skeleton.vitals.currentHp !== 0) {
    throw new Error("Dragon breath failed to defeat the low-health Skeleton");
  }
  console.log(`   ⏳ ${skeleton.name} has fallen (${skeleton.core.state.constructor.name}). Advancing 1 turn...`);
  skeleton.prepare();
  console.log(`   ✨ ${skeleton.name} reanimated! State: ${skeleton.core.state.constructor.name} | HP: ${skeleton.vitals.currentHp}/${skeleton.vitals.maxHp}`);

  // Test all 8 status effects on a Human target (the only lineage affected by Madness and Death Blight)
  const frenziedDuelist = mortalFactory.createBeing(MortalVariant.HUMAN) as Human;
  frenziedDuelist.name = "Vyke, Knight of the Roundtable";
  frenziedDuelist.vitals.maxHp = 2000;
  frenziedDuelist.vitals.currentHp = 2000;
  frenziedDuelist.vitals.maxFp = 200;
  frenziedDuelist.vitals.currentFp = 200;
  frenziedDuelist.attach(observer);
  observer.registerEntity(frenziedDuelist);

  console.log(`\n🧪 Testing status procs and ticks on ${frenziedDuelist.name}:`);
  const effectsToTest = [
    {
      application: new StatusApplication(hemorrhage, hemorrhage.buildupThreshold),
      tickCount: 1,
    },
    {
      application: new StatusApplication(frostbite, frostbite.buildupThreshold),
      tickCount: 1,
    },
    {
      application: new StatusApplication(poison, poison.buildupThreshold),
      tickCount: 3,
    },
    {
      application: new StatusApplication(scarletRot, scarletRot.buildupThreshold),
      tickCount: 3,
    },
    {
      application: new StatusApplication(destinedDeath, destinedDeath.buildupThreshold),
      tickCount: 3,
    },
    {
      application: new StatusApplication(madness, madness.buildupThreshold),
      tickCount: 1,
    },
    {
      application: new StatusApplication(sleep, sleep.buildupThreshold),
      tickCount: 1,
    },
  ];

  for (const { application, tickCount } of effectsToTest) {
    const beforeHp = frenziedDuelist.vitals.currentHp;
    const beforeMaxHp = frenziedDuelist.vitals.maxHp;
    const beforeFp = frenziedDuelist.vitals.currentFp;
    frenziedDuelist.statuses.applyBuildup(application, frenziedDuelist);

    for (let tick = 1; tick <= tickCount; tick += 1) {
      const tickBeforeHp = tick === 1 ? beforeHp : frenziedDuelist.vitals.currentHp;
      const tickBeforeMaxHp = tick === 1 ? beforeMaxHp : frenziedDuelist.vitals.maxHp;
      const tickBeforeFp = tick === 1 ? beforeFp : frenziedDuelist.vitals.currentFp;

      frenziedDuelist.statuses.tick(frenziedDuelist);
      if (tickBeforeHp !== frenziedDuelist.vitals.currentHp) {
        console.log();
      }

      const tickLabel = tickCount > 1 ? ` Tick ${tick}/${tickCount}` : "";
      console.log(
        `   • [${application.effect.name}]${tickLabel} HP: ${tickBeforeHp} ➔ ${frenziedDuelist.vitals.currentHp} (MaxHP: ${tickBeforeMaxHp} ➔ ${frenziedDuelist.vitals.maxHp}) | FP: ${tickBeforeFp} ➔ ${frenziedDuelist.vitals.currentFp} | State: ${frenziedDuelist.core.state.constructor.name}`,
      );
    }
    frenziedDuelist.statuses.cure(application.effect);
  }

  // Confirm that the Bolus stops subsequent Poison and Scarlet Rot ticks.
  const bolus = itemFactory.createItem("preserving-boluses") as Bolus;
  tarnished.inventory.add(bolus, 1);
  frenziedDuelist.statuses.applyBuildup(
    new StatusApplication(poison, poison.buildupThreshold),
    frenziedDuelist,
  );
  frenziedDuelist.statuses.applyBuildup(
    new StatusApplication(scarletRot, scarletRot.buildupThreshold),
    frenziedDuelist,
  );
  frenziedDuelist.statuses.tick(frenziedDuelist);
  const hpBeforeCuredTick = frenziedDuelist.vitals.currentHp;
  bolus.use(tarnished, frenziedDuelist);
  frenziedDuelist.statuses.tick(frenziedDuelist);
  console.log(
    `   🌿 ${bolus.name} removed Scarlet Rot and Poison; HP after the next tick: ${hpBeforeCuredTick} ➔ ${frenziedDuelist.vitals.currentHp}.`,
  );

  frenziedDuelist.statuses.applyBuildup(new StatusApplication(deathBlight, 150), frenziedDuelist);
  console.log(`   ☠️  [Death Blight] Triggered! Final HP of ${frenziedDuelist.name}: ${frenziedDuelist.vitals.currentHp}`);

  step("Continue to Act IV: Full Arsenal, Consumables, and the Battle Against Malenia");

  // ==========================================================================
  // ACT IV: THE BLADE OF MIQUELLA — MALENIA, GODDESS OF ROT
  // ==========================================================================
  logBanner(
    "ACT IV: THE HALIGTREE — MALENIA, BLADE OF MIQUELLA",
    "Consumables and spells, a summoned ally, and a phase transition",
  );

  // Equip the Tarnished with the full arsenal and consumables
  const malikethArmor = itemFactory.createItem("maliketh-armor") as Armor;
  const lordOfBloodTalisman = itemFactory.createItem("lord-of-blood-exultation") as Talisman;
  const erdtreeSeal = itemFactory.createItem("erdtree-seal") as Catalyst;
  const greatbow = itemFactory.createItem("lion-greatbow") as RangedWeapon;
  const radahnSpear = itemFactory.createItem("radahn-spear") as Ammunition;
  const shield = itemFactory.createItem("fingerprint-shield") as Shield;

  tarnished.loadout.equip(malikethArmor);
  tarnished.loadout.equip(lordOfBloodTalisman);
  tarnished.loadout.equip(forgedKatana);
  tarnished.loadout.equip(erdtreeSeal);
  tarnished.loadout.equip(radahnSpear);
  tarnished.vitals.recalculateMaxPoise(tarnished.loadout);

  // Mix the Flask of Wondrous Physick and use pre-battle consumables
  const physickFromCatalog = itemFactory.createItem(
    "wondrous-physick",
  ) as WondrousPhysickFlask;
  const thornyTear = itemFactory.createItem("thorny-cracked-tear") as CrystalTear;
  const bloodGrease = itemFactory.createItem("blood-grease") as Grease;
  const boiledCrab = itemFactory.createItem("boiled-crab") as CuredMeatAndLiver;
  const kukri = itemFactory.createItem("kukri") as ThrowingKnife;
  const glintstoneScrap = itemFactory.createItem("cuckoo-glintstone") as GlintstoneAndGravityTool;
  const rotPot = itemFactory.createItem("rot-pot") as ThrowingPot;
  const sparkAromatic = itemFactory.createItem("spark-aromatic") as PerfumeConsumable;
  const omenBairn = itemFactory.createItem("regal-omen-bairn") as ReusableTool;
  const mimicAsh = itemFactory.createItem("mimic-tear-ash") as SpiritAsh;

  tarnished.inventory.add(bloodGrease, 2);
  tarnished.inventory.add(boiledCrab, 2);
  tarnished.inventory.add(kukri, 5);
  tarnished.inventory.add(glintstoneScrap, 3);
  tarnished.inventory.add(omenBairn, 1);

  const physick = new WondrousPhysickFlask({
    id: physickFromCatalog.id,
    kind: physickFromCatalog.kind,
    name: physickFromCatalog.name,
    description: physickFromCatalog.description,
    maxStack: physickFromCatalog.maxStack,
    runeValue: physickFromCatalog.runeValue,
    maxCharges: physickFromCatalog.maxCharges,
    potencyMultiplier: physickFromCatalog.potencyMultiplier,
    mixes: [thornyTear],
  });
  useConsumableAndApply(physick, tarnished, tarnished);
  useConsumableAndApply(bloodGrease, tarnished, tarnished);
  useConsumableAndApply(boiledCrab, tarnished, tarnished);
  console.log(
    `🍶 Active preparation: ${tarnished.activeModifiers.map((modifier) => modifier.name).join(", ")}; Blood Grease applied to the main weapon.`,
  );

  // Memorized spells
  const adulaMoonblade = new Sorcery(
    "Adula's Moonblade",
    155,
    2,
    DamageType.MAGIC,
    new ResourceCost(12, 26),
    [new StatusApplication(frostbite, 55)],
    "Carian",
  );
  const blackBladeIncant = new Incantation(
    "Maliketh's Black Blade",
    170,
    2,
    DamageType.HOLY,
    new ResourceCost(18, 35),
    [new StatusApplication(destinedDeath, 50)],
    "Erdtree",
  );
  tarnished.loadout.memorizedSpells.push(adulaMoonblade, blackBladeIncant);

  const practiceCaster = mortalFactory.createBeing(MortalVariant.HUMAN) as Human;
  practiceCaster.name = "Carian Spellblade";
  practiceCaster.baseAttributes.intelligence = 60;
  practiceCaster.baseAttributes.faith = 60;
  practiceCaster.vitals.maxFp = 200;
  practiceCaster.vitals.currentFp = 200;
  practiceCaster.vitals.maxStamina = 100;
  practiceCaster.vitals.currentStamina = 100;
  practiceCaster.loadout.equip(erdtreeSeal);
  practiceCaster.loadout.memorizedSpells.push(adulaMoonblade, blackBladeIncant);

  const practiceTarget = mortalFactory.createBeing(MortalVariant.HUMAN) as Human;
  practiceTarget.name = "Leyndell Training Guard";
  practiceTarget.vitals.maxHp = 5000;
  practiceTarget.vitals.currentHp = 5000;
  practiceTarget.attach(observer);
  observer.registerEntity(practiceTarget);

  console.log(`\n✨ Spell demonstration against ${practiceTarget.name}:`);
  for (const [spellType, strategy] of [
    ["Sorcery", new SorceryStrategy()],
    ["Incantation", new IncantationStrategy()],
  ] as const) {
    console.log(`   ✨ Casting ${spellType}...`);
    const command = strategy.selectAction(practiceCaster, practiceTarget);
    const result = command.execute(practiceCaster, practiceTarget);
    for (const effect of result.effects) {
      effect.apply(practiceCaster, practiceTarget);
    }
  }

  // Configure Malenia
  const malenia = divinityFactory.createBeing(DivinityVariant.DEMIGOD) as Demigod;
  malenia.name = "Malenia, Blade of Miquella";
  malenia.faction = demigodFaction;
  malenia.baseAttributes.dexterity = 65;
  malenia.baseAttributes.vigor = 55;
  malenia.vitals.maxHp = 1800;
  malenia.vitals.currentHp = 1800;
  malenia.vitals.maxFp = 200;
  malenia.vitals.currentFp = 200;
  malenia.vitals.maxStamina = 180;
  malenia.vitals.currentStamina = 180;
  malenia.vitals.maxPoise = 65;
  malenia.vitals.currentPoise = 65;
  malenia.attach(observer);

  const handOfMalenia = itemFactory.createItem("hand-of-malenia") as MeleeWeapon;
  const maleniaSword = new MeleeWeapon({
    id: handOfMalenia.id,
    kind: handOfMalenia.kind,
    name: handOfMalenia.name,
    description: handOfMalenia.description,
    maxStack: 1,
    runeValue: 20000,
    reach: 2.8,
    canTwoHand: true,
    twoHandedStrengthMultiplier: 1.5,
    category: MeleeWeaponCategory.KATANA,
    track: new SomberForgeTrack(),
    baseUpgradeRuneCost: handOfMalenia.baseUpgradeRuneCost,
    basePhysicalDamage: 155,
    scaling: handOfMalenia.scaling,
    baseCost: handOfMalenia.baseCost,
    equips: new Skill("Waterfowl Dance", 1.65, new ResourceCost(18, 20), [
      new StatusApplication(scarletRot, 45),
    ]),
  });
  malenia.loadout.equip(maleniaSword);
  malenia.combatStrategy = new CompositeStrategy(
    [
      new WeightedOption(3, new LightAttackStrategy(1.15)),
      new WeightedOption(2, new WeaponArtStrategy()),
    ],
    rng,
  );

  // Demonstrate effects on a mortal target; Divinity rejects non-God-Slaying packets.
  console.log(`🎯 Consumable demonstration against ${practiceTarget.name}:`);
  useConsumableAndApply(kukri, tarnished, practiceTarget);
  useConsumableAndApply(glintstoneScrap, tarnished, practiceTarget);
  useConsumableAndApply(rotPot, tarnished, practiceTarget);
  useConsumableAndApply(sparkAromatic, tarnished, practiceTarget);
  useConsumableAndApply(omenBairn, tarnished, practiceTarget);
  console.log(`   (Reserve arsenal checked: ${greatbow.name} and ${shield.name})`);

  if (!tarnished.vitals.spendCost(mimicAsh.summonCost)) {
    throw new Error("The Tarnished lacks FP to summon the Mimic Tear");
  }
  const mimic = mimicAsh.materialize(spiritFactory);
  mimic.name = "Mimic Tear";
  mimic.faction = tarnishedFaction;
  mimic.loadout.equip(forgedKatana);
  mimic.combatStrategy = new CompositeStrategy(
    [new WeightedOption(1, new LightAttackStrategy(1.0))],
    rng,
  );
  mimic.attach(observer);
  observer.registerEntity(mimic);
  console.log(`🪞 ${mimic.name} was summoned and will join the Tarnished's turns.`);

  // Melee combat: selected actions have weapons and resources available.
  tarnished.combatStrategy = new CompositeStrategy(
    [
      new WeightedOption(3, new LightAttackStrategy(1.15)),
      new WeightedOption(2, new HeavyAttackStrategy(1.4, 30)),
      new WeightedOption(3, new WeaponArtStrategy()),
    ],
    rng,
  );

  let goddessPhase = false;
  const maleniaDuel = runDuelWithTelemetry(tarnished, malenia, observer, 14, (_turn, currentBoss) => {
    if (
      !goddessPhase &&
      currentBoss.vitals.currentHp > 0 &&
      currentBoss.vitals.currentHp <= currentBoss.vitals.maxHp * 0.55
    ) {
      goddessPhase = true;
      currentBoss.vitals.heal(500, 100);
      multiplyBaseAttributes(currentBoss, 1.25);
      currentBoss.core.name = "Malenia, Goddess of Rot";
      console.log(`\n🌺 [PHASE 2 CUTSCENE] "Wait... The scarlet bloom flowers once more..."`);
      return new ApotheosisDecorator(
        malenia,
        malenia,
        "Malenia, Goddess of Rot",
        1.25,
      );
    }
    return currentBoss;
  }, [mimic]);

  if (maleniaDuel.winner === tarnished) {
    logSystemAlert("DEMIGOD FELLED — MALENIA, GODDESS OF ROT");
  }

  step("Continue to Act V: The Erdtree's Climax — Radagon and the Elden Beast");

  // ==========================================================================
  // ACT V: THE HEART OF THE ERDTREE — RADAGON & THE ELDEN BEAST (OUTER GOD AVATAR)
  // ==========================================================================
  logBanner(
    "ACT V: THE PRISTINE THRONE — RADAGON AND THE ELDEN BEAST",
    "Resting at a Site of Grace, BloodAffinityDecorator, and OuterGodAvatarDecorator",
  );

  // Rest at a Site of Grace (replenish flasks and fully restore the Tarnished)
  const crimsonFlask = new CrimsonFlask(650, 6, 1.3);
  const ceruleanFlask = new CeruleanFlask(150, 4, 1.3);
  crimsonFlask.replenish();
  ceruleanFlask.replenish();
  tarnished.activeModifiers.length = 0;
  if (bloodGrease.grantsStatus) {
    const greaseApplicationIndex = forgedKatana.applications.indexOf(
      bloodGrease.grantsStatus,
    );
    if (greaseApplicationIndex !== -1) {
      forgedKatana.applications.splice(greaseApplicationIndex, 1);
    }
  }
  useConsumableAndApply(crimsonFlask, tarnished, tarnished);
  useConsumableAndApply(ceruleanFlask, tarnished, tarnished);
  tarnished.vitals.heal(tarnished.vitals.maxHp, tarnished.vitals.maxFp);
  tarnished.vitals.currentStamina = tarnished.vitals.maxStamina;
  tarnished.vitals.currentPoise = tarnished.vitals.maxPoise;
  observer.registerEntity(tarnished);

  // Decorate the Tarnished's final weapon with BloodAffinity and FireGrease
  const bloodDecorated = new BloodAffinityDecorator(
    forgedKatana,
    new StatusApplication(hemorrhage, 60),
    1.25,
  );
  const ultimateBlade = new FireGreaseDecorator(
    bloodDecorated,
    DamageType.FIRE,
    [],
  );
  const ultimateSample = ultimateBlade.calculateDamage(tarnished.effectiveAttributes);
  console.log(
    `🗡️  Final Decorated Weapon: ${forgedKatana.name} + Fire Grease | Estimated Base Damage: ${ultimateSample.totalDamage} | GodSlaying: ${ultimateSample.godSlaying}`,
  );
  const decoratedBladeStrategy: CombatStrategy = {
    selectAction: () =>
      new WeaponAttackCommand(ultimateBlade, { motionValue: 1.15 }),
  };
  tarnished.combatStrategy = new CompositeStrategy(
    [
      new WeightedOption(4, decoratedBladeStrategy),
      new WeightedOption(2, new HeavyAttackStrategy(1.45, 32)),
      new WeightedOption(2, new WeaponArtStrategy()),
    ],
    rng,
  );

  radagon.faction = demigodFaction;
  radagon.baseAttributes.strength = 65;
  radagon.baseAttributes.faith = 70;
  radagon.vitals.maxHp = 1900;
  radagon.vitals.currentHp = 1900;
  radagon.vitals.maxFp = 200;
  radagon.vitals.currentFp = 200;
  radagon.vitals.maxStamina = 200;
  radagon.vitals.currentStamina = 200;
  radagon.vitals.maxPoise = 90;
  radagon.vitals.currentPoise = 90;
  radagon.attach(observer);

  const marikaHammer = new MeleeWeapon({
    id: "marika-hammer",
    kind: ItemKind.MELEE_WEAPON,
    name: "Marika's Hammer",
    description: "A divine hammer forged in the land of the Numen.",
    maxStack: 1,
    runeValue: 30000,
    reach: 2.3,
    canTwoHand: true,
    twoHandedStrengthMultiplier: 1.5,
    category: MeleeWeaponCategory.HAMMER,
    basePhysicalDamage: 165,
    scaling: new ScalingProfile(
      new Map([
        [AttributeName.STRENGTH, Grade.B],
        [AttributeName.FAITH, Grade.B],
      ]),
    ),
  });
  radagon.loadout.equip(marikaHammer);
  radagon.combatStrategy = new CompositeStrategy(
    [
      new WeightedOption(3, new LightAttackStrategy(1.2)),
      new WeightedOption(2, new HeavyAttackStrategy(1.45, 32)),
    ],
    rng,
  );

  let eldenBeastTriggered = false;
  const finalDuel = runDuelWithTelemetry(tarnished, radagon, observer, 16, (_turn, currentGod) => {
    if (
      !eldenBeastTriggered &&
      currentGod.vitals.currentHp > 0 &&
      currentGod.vitals.currentHp <= currentGod.vitals.maxHp * 0.55
    ) {
      eldenBeastTriggered = true;
      currentGod.vitals.heal(800, 100);
      console.log(`\n🌌 [FINAL CUTSCENE] The Greater Will manifests its cosmic incarnation: THE ELDEN BEAST!`);
      currentGod.core.name = "Elden Beast";
      return new OuterGodAvatarDecorator(
        radagon,
        radagon,
        new StatusApplication(destinedDeath, 35),
      );
    }
    return currentGod;
  }, [mimic]);

  if (finalDuel.winner === tarnished && eldenBeastTriggered) {
    logSystemAlert("GOD SLAIN — ELDEN BEAST");
  } else if (finalDuel.winner === tarnished) {
    logSystemAlert("RADAGON FELLED — THE ELDEN BEAST DID NOT MANIFEST");
    return;
  } else {
    console.log("\n⚠️  The final battle was not won; the Age of the Stars will not be proclaimed.");
    return;
  }

  // ==========================================================================
  // EPILOGUE: THE AGE OF THE STARS (RANNI THE WITCH)
  // ==========================================================================
  logBanner(
    "EPILOGUE: THE AGE OF THE STARS",
    "Closing the cycle in the World.instance Singleton",
  );

  const ranni = divinityFactory.createBeing(DivinityVariant.DEMIGOD) as Demigod;
  ranni.name = "Ranni the Witch";
  ranni.domain = "Dark Moon & Cold Night";
  darkMoon.chooseEmpyrean(ranni, blaidd);

  const lunarUnion = new Union("Dark Moon Ring Vow", ranni, tarnished);
  const ageOfStars = new Age(
    "Age of the Stars",
    "Order of the Chill Night",
    ranni,
    liurnia,
    lunarUnion,
    darkMoon,
  );

  World.instance.proclaimNewAge(ageOfStars);

  console.log(`🌙 Ranni summons the Dark Moon and ends the Outer Gods' interference.`);
  console.log(`   • Proclaimed Age: ${World.instance.currentAge?.name}`);
  console.log(`   • Sovereign: ${World.instance.currentAge?.sovereign.name}`);
  console.log(`   • Eternal Consort: ${World.instance.currentAge?.union?.consort.name}`);
  console.log(`   • Outer God: ${World.instance.currentAge?.patronGod?.name}`);
  console.log(`   • Loyal Shadow: ${ranni.empyreanRole?.shadow.name}`);
  console.log("\n══════════════════════════ CHRONICLE'S END ══════════════════════════\n");
}

// ============================================================================
// INITIALIZATION
// ============================================================================
console.log("╔══════════════════════════════════════════════════════════════════════════╗");
console.log("║       ELDEN RING — DOMAIN ENGINE & CINEMATIC SIMULATOR                   ║");
console.log("╚══════════════════════════════════════════════════════════════════════════╝");
const interactive = process.stdin.isTTY
  ? prompt("Pause after each act to read the story? (y/n) [default: n]: ")
      .trim()
      .toLowerCase() === "y"
  : false;
runUltraChronicle(interactive);