import * as EldenRing from "./index.js";

// Expose the project's actual compiled classes in the browser's global scope.
(window as unknown as { EldenRing: typeof EldenRing }).EldenRing = EldenRing;

export function bootRealEngine() {
  const {
    World,
    Region,
    MajorStructure,
    Age,
    Union,
    DivinityFactory,
    BeastFactory,
    MortalFactory,
    DragonFactory,
    UndeadFactory,
    DivinityVariant,
    BeastVariant,
    MortalVariant,
    DragonVariant,
    UndeadVariant,
    StatusEffectRegistry,
    Hemorrhage,
    Frostbite,
    Poison,
    ScarletRot,
    DestinedDeath,
    Madness,
    Sleep,
    DeathBlight,
    DamagedEvent,
    PoiseBrokenEvent,
    StateChangedEvent,
    FallenEvent,
    LightAttackStrategy,
    HeavyAttackStrategy,
    CompositeStrategy,
    WeightedOption,
    SeededRandomGenerator,
    MeleeWeapon,
    MeleeWeaponCategory,
    ItemKind,
    DamageType,
    ScalingProfile,
    AttributeName,
    Grade,
    ResourceCost,
    SomberForgeTrack,
    StandardForgeTrack,
    UpgradeMaterial,
    UpgradeCategory,
    TrackKind,
    ApotheosisDecorator,
  } = EldenRing;

  // 1. Register the 8 actual status effects.
  const registry = new StatusEffectRegistry();
  [
    new Hemorrhage(),
    new Frostbite(),
    new Poison(),
    new ScarletRot(),
    new DestinedDeath(),
    new Madness(),
    new Sleep(),
    new DeathBlight(),
  ].forEach((effect) => registry.register(effect));

  // 2. Actual factories.
  const divinityFactory = new DivinityFactory();
  const beastFactory = new BeastFactory();
  const mortalFactory = new MortalFactory();
  const dragonFactory = new DragonFactory();
  const undeadFactory = new UndeadFactory();

  // 3. Instantiate actual domain characters.
  const greaterWill = divinityFactory.createBeing(DivinityVariant.OUTER_GOD) as EldenRing.OuterGod;
  greaterWill.name = "The Greater Will";
  greaterWill.domain = "Golden Order";

  const marika = divinityFactory.createBeing(DivinityVariant.DEMIGOD) as EldenRing.Demigod;
  marika.name = "Queen Marika the Eternal";

  const radagon = divinityFactory.createBeing(DivinityVariant.DEMIGOD) as EldenRing.Demigod;
  radagon.name = "Radagon of the Golden Order";
  radagon.vitals.maxHp = 1800;
  radagon.vitals.currentHp = 1800;
  radagon.vitals.maxPoise = 80;
  radagon.vitals.currentPoise = 80;

  const malenia = divinityFactory.createBeing(DivinityVariant.DEMIGOD) as EldenRing.Demigod;
  malenia.name = "Malenia, Blade of Miquella";
  malenia.vitals.maxHp = 1850;
  malenia.vitals.currentHp = 1850;
  malenia.vitals.maxPoise = 65;
  malenia.vitals.currentPoise = 65;

  const radahn = divinityFactory.createBeing(DivinityVariant.DEMIGOD) as EldenRing.Demigod;
  radahn.name = "Starscourge Radahn";
  radahn.vitals.maxHp = 2100;
  radahn.vitals.currentHp = 2100;
  radahn.vitals.maxPoise = 120;
  radahn.vitals.currentPoise = 120;

  const maliketh = beastFactory.createBeing(BeastVariant.DIVINE_BEAST) as EldenRing.DivineBeast;
  maliketh.name = "Maliketh, the Black Blade";
  greaterWill.chooseEmpyrean(marika, maliketh);

  const tarnished = mortalFactory.createBeing(MortalVariant.HUMAN) as EldenRing.Human;
  tarnished.name = "Tarnished of No Renown";
  tarnished.isTarnished = true;
  tarnished.graceSight = true;
  tarnished.vitals.maxHp = 1500;
  tarnished.vitals.currentHp = 1500;
  tarnished.wallet.add(500000);

  const fortissax = dragonFactory.createBeing(DragonVariant.ANCIENT_DRAGON) as EldenRing.AncientDragon;
  fortissax.name = "Lichdragon Fortissax";

  const skeleton = undeadFactory.createBeing(UndeadVariant.SKELETON) as EldenRing.Skeleton;
  skeleton.name = "Skeleton Militiaman";

  // 4. Actual weapons and combat strategies.
  const rng = new SeededRandomGenerator(20220225);

  const handOfMalenia = new MeleeWeapon({
    id: "hand-of-malenia",
    kind: ItemKind.MELEE_WEAPON,
    name: "Hand of Malenia",
    description: "Malenia's golden katana.",
    maxStack: 1,
    runeValue: 20000,
    reach: 2.5,
    canTwoHand: true,
    twoHandedStrengthMultiplier: 1.5,
    category: MeleeWeaponCategory.KATANA,
    track: new SomberForgeTrack(),
    basePhysicalDamage: 140,
    scaling: new ScalingProfile(new Map([[AttributeName.DEXTERITY, Grade.A]])),
    baseCost: new ResourceCost(14, 0),
  });
  const somberAncient = new UpgradeMaterial({
    id: "somber-ancient",
    kind: ItemKind.UPGRADE_MATERIAL,
    name: "Somber Ancient Dragon Smithing Stone",
    description: "The final somber smithing stone.",
    maxStack: 99,
    runeValue: 5000,
    category: UpgradeCategory.SMITHING_STONE,
    tier: 10,
    isFinal: true,
    trackKind: TrackKind.SOMBER,
  });
  handOfMalenia.progress.level = 9;
  handOfMalenia.onUpgraded(somberAncient); // Ativa GodSlayingState
  malenia.loadout.equip(handOfMalenia);
  malenia.combatStrategy = new CompositeStrategy(
    [
      new WeightedOption(0.7, new LightAttackStrategy(1.1)),
      new WeightedOption(0.3, new HeavyAttackStrategy(1.5)),
    ],
    rng,
  );

  const uchigatana = new MeleeWeapon({
    id: "uchigatana",
    kind: ItemKind.MELEE_WEAPON,
    name: "Uchigatana",
    description: "A traditional katana from the Land of Reeds.",
    maxStack: 1,
    runeValue: 1000,
    reach: 2.0,
    canTwoHand: true,
    twoHandedStrengthMultiplier: 1.5,
    category: MeleeWeaponCategory.KATANA,
    track: new StandardForgeTrack(),
    basePhysicalDamage: 115,
    scaling: new ScalingProfile(new Map([[AttributeName.DEXTERITY, Grade.C]])),
    baseCost: new ResourceCost(10, 0),
  });
  tarnished.loadout.equip(uchigatana);
  tarnished.combatStrategy = new CompositeStrategy(
    [new WeightedOption(1, new LightAttackStrategy(1.0))],
    rng,
  );

  // 5. Populate the actual World.instance Singleton.
  const world = World.instance;
  const limgrave = new Region(
    "Limgrave",
    "Temperate Hills",
    1,
    new MajorStructure("Stormveil Castle", "Legacy Dungeon", true),
  );
  const caelid = new Region(
    "Caelid",
    "Scarlet Wasteland",
    3,
    new MajorStructure("Redmane Castle", "Fortress", true),
    radahn,
  );
  const altus = new Region(
    "Altus Plateau",
    "Golden Plains",
    4,
    new MajorStructure("Leyndell, Royal Capital", "Capital", true),
  );
  const haligtree = new Region(
    "Consecrated Snowfield",
    "Blizzard Tundra",
    5,
    new MajorStructure("Elphael, Brace of the Haligtree", "Legacy Dungeon", true),
    malenia,
  );

  [limgrave, caelid, altus, haligtree].forEach((r) => world.registerRegion(r));

  const goldenUnion = new Union("Sacred Union", marika, radagon);
  const ageOfErdtree = new Age(
    "Age of the Erdtree",
    "Golden Order",
    marika,
    altus,
    goldenUnion,
    greaterWill,
  );
  world.proclaimNewAge(ageOfErdtree);

  // 6. Actual Observer dispatching BeingEvents to the Cinema HTML viewer.
  const cinemaBridgeObserver: EldenRing.BeingObserver = {
    update(subject: EldenRing.Combatant, event: EldenRing.BeingEvent) {
      let kind = "EVENT";
      let detail = "";

      if (event instanceof DamagedEvent) {
        kind = "DAMAGED";
        detail = `Raw damage: ${event.packet.totalDamage} | Poise: ${event.packet.poiseDamage}${
          event.packet.godSlaying ? " [GOD-SLAYING]" : " [MORTAL]"
        }`;
      } else if (event instanceof PoiseBrokenEvent) {
        kind = "POISE_BROKEN";
        detail = "Poise broken! StaggeredState activated.";
      } else if (event instanceof StateChangedEvent) {
        kind = "STATE_CHANGED";
        detail = `${event.from.constructor.name} → ${event.to.constructor.name}`;
      } else if (event instanceof FallenEvent) {
        kind = "FALLEN";
        detail = `Cause: ${event.cause}`;
      }

      window.dispatchEvent(
        new CustomEvent("elden-ring-event", {
          detail: {
            timestamp: event.timestamp,
            subject: subject.name,
            hp: subject.vitals.currentHp,
            maxHp: subject.vitals.maxHp,
            poise: subject.vitals.currentPoise,
            kind,
            detail,
          },
        }),
      );
    },
  };

  [marika, malenia, radahn, radagon, tarnished, fortissax, skeleton].forEach((b) =>
    b.attach(cinemaBridgeObserver),
  );

  return {
    world,
    registry,
    beings: { marika, malenia, radahn, radagon, tarnished, fortissax, skeleton },
    weapons: { handOfMalenia, uchigatana },
    observer: cinemaBridgeObserver,
    ascendMalenia() {
      const goddess = new ApotheosisDecorator(
        malenia,
        malenia,
        "Malenia, Goddess of Rot",
        1.45,
        [new WeightedOption(0.5, new HeavyAttackStrategy(1.8))],
      );
      goddess.attach(cinemaBridgeObserver);
      return goddess;
    },
  };
}

(window as unknown as { bootRealEngine: typeof bootRealEngine }).bootRealEngine = bootRealEngine;