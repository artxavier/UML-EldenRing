# ⚔️ Elden Ring — Domain Engine & Cinematic Simulator

> An object-oriented model of the **Elden Ring** universe in **TypeScript**, with a **complete UML (Mermaid)**, **9 GoF design patterns** applied to a rich domain, and an **interactive web interface** that runs the real engine in the browser.

![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-22+-339933?logo=nodedotjs&logoColor=white)
![UML](https://img.shields.io/badge/UML-Mermaid-FF3670)
![Classes](https://img.shields.io/badge/UML%20classes-206-8A2BE2)
![Patterns](https://img.shields.io/badge/GoF%20patterns-9-orange)
![Typecheck](https://img.shields.io/badge/typecheck-0%20errors-brightgreen)

---

## 📑 Table of Contents

1. [About](#-about)
2. [Highlights](#-highlights)
3. [Quick Start](#-quick-start)
4. [Available Scripts](#-available-scripts)
5. [Interactive Simulator (`npm run cinema`)](#-interactive-simulator-npm-run-cinema)
6. [UML Diagram (`npm run uml`)](#-uml-diagram-npm-run-uml)
7. [Architecture](#-architecture)
8. [Design Patterns](#-design-patterns)
   - [Verification summary](#verification-summary)
   - [1. Singleton](#1-singleton)
   - [2. Template Method](#2-template-method)
   - [3. Decorator](#3-decorator)
   - [4. State](#4-state)
   - [5. Observer](#5-observer)
   - [6. Strategy](#6-strategy)
   - [7. Composite](#7-composite)
   - [8. Command](#8-command)
   - [9. Factory Method](#9-factory-method)
   - [Supporting idioms (not GoF)](#supporting-idioms-not-gof)
   - [Patterns deliberately not claimed](#patterns-deliberately-not-claimed)
9. [Domain Rules Modeled](#-domain-rules-modeled)
10. [Demo Script (`main.ts`)](#-demo-script-maints)
11. [Folder Structure](#-folder-structure)
12. [Design Decisions](#-design-decisions)
13. [Troubleshooting](#-troubleshooting)
14. [Credits](#-credits)

---

## 🌍 About

This project models the *Elden Ring* universe as an object-oriented **domain engine**: beings (gods, demigods, dragons, mortals, undead, constructs, beasts), turn-based combat, equipment, items, weapon forging, status effects, the world and its Ages.

It is the **final project** for **Software Design Laboratory** (**ECOT12A**) and **Software Design**, both taught by Professor **Enzo Seraphim**. It brings together topics studied in both courses: **UML applied to TypeScript** and **design patterns**.

The goal is to show, in a large and cohesive domain, how design patterns solve real modeling problems: changing behavior at runtime, favoring composition over deep inheritance, decoupling through events, and centralizing object creation.

The repository delivers three complementary things:

| Deliverable | What it is | Where |
|---|---|---|
| **Code** | TypeScript (`strict`) domain engine, ~7,600 lines across 227 source files | `src/` |
| **UML** | Complete Mermaid class diagram + 9 thematic diagrams | `UML-Diagram.mmd`, `DesingPatterns-SubDiagrams/images/` |
| **Simulator** | Narrative terminal demo and interactive web interface | `src/main.ts`, `mainViewer.html` |

---

## ✨ Highlights

- 🧬 **206 classes, interfaces and enums documented in the UML**, all present in the code (and vice versa).
- 🧩 **9 GoF design patterns** applied with a clear purpose, each mapped to concrete files ([see below](#-design-patterns)).
- 🔒 **TypeScript in `strict` mode**, with `exactOptionalPropertyTypes` and `verbatimModuleSyntax`. `tsc --noEmit` passes with **0 errors**.
- 🎲 **Deterministic combat**: action selection uses an injectable `RandomGenerator` (`SeededRandomGenerator`), so simulations are reproducible.
- 🎬 **Web simulator** that runs the real compiled classes (not a reimplementation), with a step-by-step duel and the full chronicle.
- 🗺️ **Navigable UML**: viewer with zoom, pan and text search.
- 📝 **Documented code**: every public class has a TSDoc comment stating its role and the pattern it implements.
- 📦 **Minimal dependencies**: only `prompt-sync` at runtime; the simulator server uses Node built-ins only.

---

## 🚀 Quick Start

### Prerequisites

- **Node.js 22 or later** (tested on 22 LTS)
- **npm** (bundled with Node)
- To regenerate the UML: an internet connection (`npx` downloads `@mermaid-js/mermaid-cli` the first time)

### Install and run

```bash
# 1. Install dependencies
npm install

# 2. Run the narrative demo in the terminal
npm start

# 3. Open the interactive web simulator
npm run cinema

# 4. Generate and open the navigable UML diagram
npm run uml
```

> 💡 **Just want to see the diagram?** Open `uml-standalone.html` directly in a browser. It already embeds the SVG and needs no build step.

---

## 🛠️ Available Scripts

| Command | What it does |
|---|---|
| `npm run build` | Compiles `src/` into `dist/` with `tsc` (also emits source maps and `.d.ts` files). |
| `npm run typecheck` | Type-checks without emitting files (`tsc --noEmit`). |
| `npm start` | Builds and runs the narrative demo (`dist/main.js`) in the terminal. |
| `npm run cinema` | Builds and starts the local web simulator server. |
| `npm run uml` | Renders `UML-Diagram.mmd` to SVG, builds `uml-standalone.html` and opens it in the browser. |

### Simulator options and environment variables

```bash
npm run cinema -- --no-open      # do not open the browser automatically
PORT=5173 npm run cinema         # change the port (default: 4173)
HOST=0.0.0.0 npm run cinema      # expose on the local network (default: 127.0.0.1)
```

---

## 🎬 Interactive Simulator (`npm run cinema`)

Starts a local HTTP server (no external dependencies) and opens `mainViewer.html`. The page imports `dist/web.js`, which exposes the **real engine classes** to the browser, so everything you see is executed by the project's own code.

The interface provides the following actions:

| Feature | Description |
|---|---|
| ⚔️ **Boss duel** | Run the full duel, advance one turn at a time, or restart the encounter; choose an action for each turn. |
| 📜 **Full chronicle** | Run the complete chronicle or advance one act at a time, using the same script as `main.ts` with live output. |
| 🔥 **Hewg's Secret** | Upgrade a Somber weapon to +1 or attack a demigod to demonstrate immunity to mortal damage and the effect of the `godSlaying` flag. |
| 🌌 **World Age** | Toggles between the Age of the Erdtree and the Age of the Stars through `World.proclaimNewAge` (Singleton). |
| 🧾 **Event log** | Event panel fed by the Observer pattern (damage, poise break, state change, fall). |

Internal endpoints (useful for debugging): `POST /api/run` starts the `main.js` execution; `GET /api/stream` delivers its output via *Server-Sent Events*.

---

## 🗺️ UML Diagram (`npm run uml`)

The complete class diagram lives in [`UML-Diagram.mmd`](UML-Diagram.mmd) (Mermaid, ~1,500 lines, 206 classes). Because it is large, there are three ways to consume it:

### 1. Navigable viewer — `uml-standalone.html`

Generated by `npm run uml` (or already included in the repository). It provides:

- **Zoom and pan** (via the `svg-pan-zoom` library);
- **Text search** with `Ctrl/⌘ + F`: `Enter` jumps to the next match, `Shift + Enter` to the previous one, and `Esc` closes the search bar.

> ℹ️ The zoom/pan library is loaded from a CDN (`cdn.jsdelivr.net`), so an internet connection is required when opening the viewer.

### 2. Thematic diagrams — `DesingPatterns-SubDiagrams/`

The full diagram is split into nine themed views that are easier to read and cite in reports. Each view has its Mermaid source in `DesingPatterns-SubDiagrams/` (also embedded in the [Design Patterns](#-design-patterns) section) and a rendered SVG in `DesingPatterns-SubDiagrams/images/`.

| # | Mermaid source | Rendered SVG | Content |
|---|---|---|---|
| 01 | `01-world-singleton.mmd` | `DesingPatterns-SubDiagrams/images/01-world-singleton.svg` | World, Ages, Regions, Unions — **Singleton** |
| 02 | `02-core-vitals-loadout.mmd` | `DesingPatterns-SubDiagrams/images/02-core-vitals-loadout.svg` | Vitals, Wallet, Inventory, Loadout, `DamagePacket` |
| 03 | `03-beings-hierarchy-decorator.mmd` | `DesingPatterns-SubDiagrams/images/03-beings-hierarchy-decorator.svg` | Being hierarchy and forms — **Decorator** |
| 04 | `04-states-status-observer.mmd` | `DesingPatterns-SubDiagrams/images/04-states-status-observer.svg` | States, status effects and events — **State** and **Observer** |
| 05 | `05-weapons-forging-strategy-state-decorator.mmd` | `DesingPatterns-SubDiagrams/images/05-weapons-forging-strategy-state-decorator.svg` | Weapons, forging and affinities — **Strategy**, **State** and **Decorator** |
| 06 | `06-items-consumables-template-method.mmd` | `DesingPatterns-SubDiagrams/images/06-items-consumables-template-method.svg` | Items and consumables — **Template Method** |
| 07 | `07-combat-strategy-composite.mmd` | `DesingPatterns-SubDiagrams/images/07-combat-strategy-composite.svg` | Combat strategies — **Strategy** and **Composite** |
| 08 | `08-combat-command-effects.mmd` | `DesingPatterns-SubDiagrams/images/08-combat-command-effects.svg` | Commands and effects — **Command** |
| 09 | `09-factories-catalog.mmd` | `DesingPatterns-SubDiagrams/images/09-factories-catalog.svg` | Factories and item catalog — **Factory Method** |

**Consistency rule:** every class, attribute, method, visibility and inheritance line in these views is copied from `UML-Diagram.mmd`, and `UML-Diagram.mmd` was checked against the compiled declarations (`dist/*.d.ts`) of the code. If the code changes, update `UML-Diagram.mmd` first and then the views.

To re-render the SVGs from the Mermaid sources (run from the project root):

```bash
for f in DesingPatterns-SubDiagrams/*.mmd; do
  npx -p @mermaid-js/mermaid-cli mmdc -i "$f" \
    -o "DesingPatterns-SubDiagrams/images/$(basename "$f" .mmd).svg" \
    -p DesingPatterns-SubDiagrams/puppeteer-config.json -c mermaid.config.json
done
```

### 3. Editable source — `UML-Diagram.mmd`

Can be pasted into [mermaid.live](https://mermaid.live) or opened in any editor with Mermaid support. The diagram also carries **notes** explaining the subtler rules (for example, the difference between `Effect`, `StatusEffect`, `Modifier` and `FormDecorator`).

---

## 🏛️ Architecture

This diagram covers the build pipeline, both runtime entry points, the browser/server boundary, and the engine's major modules. Labeled arrows distinguish build steps, runtime calls, and module dependencies.

```mermaid
flowchart TB
    subgraph Build["Build and launch"]
        START["npm start"]
        CINEMA["npm run cinema"]
        TSC["npm run build<br/>TypeScript compiler"]
    end

    subgraph Runtime["Runtime entry points"]
        CLI["src/main.ts → dist/main.js<br/>Terminal demo"]
        SERVER["scripts/cinema-server.mjs<br/>Node.js HTTP · static files · API · SSE"]
        VIEW["mainViewer.html<br/>Browser interface"]
        BROWSER["Browser"]
        WEB["src/web.ts → dist/web.js<br/>Engine bridge · bootRealEngine()"]
        PROMPT["prompt-sync"]
    end

    subgraph Engine["TypeScript domain engine · src/"]
        API["src/index.ts → dist/index.js<br/>Public export barrel"]

        subgraph Domain["Domain modules"]
            BEINGS["beings/<br/>Entities · combatants · decorators"]
            FACTORIES["factories/<br/>Being creation"]
            WORLD["world/<br/>World · ages · regions"]
            COMBAT["combat/<br/>Commands · action results"]
            STRATEGIES["strategies/<br/>Combat action selection"]
            ITEMS["items/<br/>Catalog · equipment · consumables"]
            WEAPONS["weapons/<br/>Weapons · forging"]
            EFFECTS["effects/<br/>Action outcomes"]
        end

        subgraph Shared["Shared domain support"]
            CORE["core/<br/>Vitals · inventory · loadout · wallet"]
            RULES["states/ · status/ · modifiers/<br/>Behavior and status rules"]
            EVENTS["events/ · observers/<br/>Domain events and listeners"]
            TYPES["damage/ · enums/<br/>Shared value types"]
        end

        API -->|re-exports| BEINGS
        API -->|re-exports| FACTORIES
        API -->|re-exports| WORLD
        API -->|re-exports| COMBAT
        API -->|re-exports| STRATEGIES
        API -->|re-exports| ITEMS
        API -->|re-exports| WEAPONS
        API -->|re-exports| EFFECTS
        API -->|re-exports| CORE
        API -->|re-exports| RULES
        API -->|re-exports| EVENTS
        API -->|re-exports| TYPES

        FACTORIES -->|creates| BEINGS
        BEINGS -->|composes| CORE
        BEINGS -->|uses| RULES
        BEINGS -->|emits| EVENTS
        BEINGS -->|selects actions through| STRATEGIES
        STRATEGIES -->|returns| COMBAT
        COMBAT -->|returns effects via ActionResult| EFFECTS
        BEINGS -->|applies| EFFECTS
        CORE -->|tracks status with| RULES
        CORE -->|stores and equips| ITEMS
        WEAPONS -->|extends equipment from| ITEMS
    end

    START -->|builds with| TSC
    CINEMA -->|builds with| TSC
    TSC -->|compiles| CLI
    TSC -->|compiles| API
    TSC -->|compiles| WEB
    START -->|runs after build| CLI
    CLI -->|imports| API
    CLI -->|reads terminal input| PROMPT

    CINEMA -->|starts| SERVER
    SERVER -->|serves HTML and compiled modules| BROWSER
    BROWSER -->|loads and executes| VIEW
    VIEW -->|dynamically imports| WEB
    VIEW -->|imports| API
    WEB -->|imports| API
    VIEW -->|POST /api/run · GET /api/stream| SERVER
    SERVER -->|starts on run request| CLI
```

<details open>
<summary><b>Core model — Being, Vitals, Inventory, Loadout, Wallet, status tracking</b> — <code>DesingPatterns-SubDiagrams/02-core-vitals-loadout.mmd</code></summary>

```mermaid
classDiagram
    direction TB

    note for Being "executeTurn: prepare() → performAction() → recover() | receiveDamage: vitals.receive → DamagedEvent → statuses.applyBuildup → FallenState if HP = 0 → PoiseBrokenEvent and StaggeredState if poise newly breaks and the Being survives"

    class Being {
        <<abstract>>
        +name: string
        +description: string
        +runeDrop: number
        +readonly baseAttributes: Attributes
        +readonly vitals: Vitals
        +readonly loadout: Loadout
        +readonly inventory: Inventory
        +readonly wallet: Wallet
        +readonly statuses: StatusTracker
        +readonly unlockedRecipes: string[]
        +readonly unlockedInfusions: string[]
        +readonly unlockedStock: string[]
        +activeModifiers: Modifier[]
        +state: BeingState
        +faction: Faction | undefined
        +empyreanRole: EmpyreanRole | undefined
        +combatStrategy: CombatStrategy | undefined
        +readonly attributes: Attributes
        +readonly effectiveAttributes: Attributes
        #readonly observers: BeingObserver[]
        +executeTurn(target: Combatant) void
        +prepare() void
        +performAction(target: Combatant) void
        +recover() void
        +receiveDamage(packet: DamagePacket) void
        +changeState(state: BeingState) void
        +createFallenState(cause: string) FallenState
        +notifyObservers(event: BeingEvent) void
        +attach(observer: BeingObserver) void
        +detach(observer: BeingObserver) void
    }

    class Attributes {
        +vigor: number
        +mind: number
        +endurance: number
        +strength: number
        +dexterity: number
        +intelligence: number
        +faith: number
        +arcane: number
    }

    class Vitals {
        +currentHp: number
        +maxHp: number
        +currentFp: number
        +maxFp: number
        +currentStamina: number
        +maxStamina: number
        +currentPoise: number
        +maxPoise: number
        +recalculateMaxPoise(loadout: Loadout) void
        +receive(packet: DamagePacket) void
        +isPoiseBroken() boolean
        +heal(hp: number, fp: number) void
        +spendCost(cost: ResourceCost) boolean
        +recover() void
    }

    class ResourceCost {
        +stamina: number
        +fp: number
    }

    class Wallet {
        +runes: number
        +add(amount: number) void
        +spend(amount: number) boolean
    }

    class Loadout {
        +isTwoHanding: boolean
        +hands: HandEquipment[]
        +armor: Map~ArmorSlot, Armor~
        +talismans: Talisman[]
        +ammunition: Ammunition[]
        +memorizedSpells: Spell[]
        +equip(equipment: Equipment) void
        +setTwoHanding(enabled: boolean) boolean
        +totalPoise: number
        +modifiers: Modifier[]
    }

    class Inventory {
        +add(item: Item, quantity: number) boolean
        +remove(item: Item, quantity: number) boolean
        +has(item: Item, quantity: number) boolean
    }

    class ItemStack {
        +readonly item: Item
        +quantity: number
    }

    class DamagePacket {
        +readonly damages: ReadonlyMap~DamageType, number~
        +readonly statusApplications: readonly StatusApplication[]
        +readonly poiseDamage: number
        +readonly godSlaying: boolean
        +totalDamage: number
        +withGodSlaying() DamagePacket
    }

    class StatusTracker {
        +applyBuildup(application: StatusApplication, target: Being) void
        +cure(effect: StatusEffect) void
        +tick(target: Being) void
    }

    class EffectMeter {
        +currentBuildup: number
        +remainingTurns: number
        +isProcced: boolean
    }

    class Modifier {
        +name: string
        +additive: ReadonlyMap~AttributeName, number~
        +multiplicative: ReadonlyMap~AttributeName, number~
        +remainingTurns?: number
        +modify(attributes: Attributes) Attributes
    }

    Being "1" *-- "1" Vitals : vitals
    Being "1" *-- "1" Wallet : wallet
    Being "1" *-- "1" Inventory : inventory
    Being "1" *-- "1" Loadout : loadout
    Being "1" *-- "1" Attributes : baseAttributes
    Being "1" *-- "1" StatusTracker : statuses
    Being "1" *-- "0..*" Modifier : activeModifiers
    Inventory "1" *-- "0..*" ItemStack : stacks
    Inventory "1" o-- "0..*" Item : uniqueItems
    ItemStack "1" --> "1" Item : item
    StatusTracker "1" *-- "0..*" EffectMeter : meters
    EffectMeter "1" --> "1" StatusEffect : definition
    Vitals ..> DamagePacket : receives
    Vitals ..> Loadout : reads poise
    Vitals ..> ResourceCost : spendCost
```

</details>

### Anatomy of a turn

The heart of the engine is the **Template Method** `Being.executeTurn(target)`:

```mermaid
sequenceDiagram
    participant T as Turn
    participant B as Being
    participant S as StatusTracker / State
    participant C as CombatStrategy
    participant K as CombatCommand
    participant E as Effect

    T->>B: executeTurn(target)
    B->>S: prepare(): tick statuses, expire modifiers, handlePhase()
    B->>C: performAction(): selectAction(self, target)
    C-->>B: CombatCommand
    B->>K: execute(self, target)
    K-->>B: ActionResult (effects + cost)
    B->>E: apply(self, target) for each effect
    B->>B: recover(): regenerate vitals (unless Fallen)
```

### Anatomy of incoming damage

`Being.receiveDamage(packet)` follows a fixed, documented order:

1. `vitals.receive(packet)` applies the damage;
2. a `DamagedEvent` is emitted;
3. status buildup is applied (`statuses.applyBuildup`);
4. if `HP = 0` → `FallenState` + `FallenEvent`;
5. if poise just broke and the being survived → `PoiseBrokenEvent` + `StaggeredState`.

---

## 🧩 Design Patterns

### Verification summary

Every pattern below was checked against the source code, not only against the UML. "Evidence" points to the concrete participants that make the pattern real (an interface/abstract type **and** at least one concrete implementation that is actually used).

| # | Pattern | Category | Status | Key evidence in the code |
|---|---|---|---|---|
| 1 | **Singleton** | Creational | ✅ Confirmed | `World` has a `private constructor` and `public static readonly instance`. |
| 2 | **Template Method** | Behavioral | ✅ Confirmed | `Being.executeTurn()` fixes the order `prepare → performAction → recover`; `Consumable.use()` fixes `canConsume → produceEffects → onConsumed`. Subclasses override only the hooks. |
| 3 | **Decorator** | Structural | ✅ Confirmed | Two independent hierarchies: `FormDecorator` (wraps a `Combatant`) and `WeaponDecorator` (wraps a `DamageSource`), each with concrete decorators. |
| 4 | **State** | Behavioral | ✅ Confirmed | Two independent hierarchies: `BeingState` (3 states) and `WeaponUpgradeState` (2 states). States return the next state and change behavior (`canAct`, `stamp`). |
| 5 | **Observer** | Behavioral | ✅ Confirmed | `Being` is the subject (`attach`/`detach`/`notifyObservers`); `Emissary` and `OuterGod` implement `BeingObserver` and are attached in `main.ts`. |
| 6 | **Strategy** | Behavioral | ✅ Confirmed | `CombatStrategy` with 10+ interchangeable implementations, assigned to `Being.combatStrategy`; `ForgeTrack` with 2 implementations. |
| 7 | **Composite** | Structural | ✅ Confirmed | `CompositeStrategy` implements `CombatStrategy` and holds `WeightedOption`s that wrap other `CombatStrategy` objects (leaf *or* composite). |
| 8 | **Command** | Behavioral | ✅ Confirmed | `CombatCommand.execute()` with 8 concrete commands returning an `ActionResult`; invoked by `Being.performAction()`. |
| 9 | **Factory Method** | Creational | ✅ Confirmed | `BeingFactory<T, V>` with 8 concrete factories; plus the hook `Being.createFallenState()`, overridden by `Skeleton`. |

**9 GoF patterns confirmed.** Supporting idioms that are *not* GoF patterns are listed [separately](#supporting-idioms-not-gof) so they are not over-claimed.

> 📌 Each pattern section below embeds the Mermaid diagram(s) that show its participants. The diagrams live in [`DesingPatterns-SubDiagrams/`](DesingPatterns-SubDiagrams/) and render directly on GitHub.

---

### 1. Singleton

**Intent:** guarantee that a class has exactly one instance and provide a global access point to it.

**In this project:** there is only one *Lands Between*. `World` holds the regions and the currently proclaimed Age, and every part of the program reads the same world.

| Role | Class / file |
|---|---|
| Singleton | `world/World.ts` — `private constructor`, `static readonly instance` |
| Collaborators | `Age`, `Region`, `Union`, `MajorStructure` (`world/`) |

**Key operations:** `registerRegion(region)`, `proclaimNewAge(age)`.

**Why it fits:** the world state (current Age, regions) must be unique and shared by the demo, the observers and the web simulator.

<details open>
<summary><b>Singleton — World, Ages, Regions, Unions</b> — <code>DesingPatterns-SubDiagrams/01-world-singleton.mmd</code></summary>

```mermaid
classDiagram
    direction TB

    class World {
        <<singleton>>
        +readonly instance: World$
        -readonly regionEntries: Region[]
        +readonly regions: readonly Region[]
        +currentAge: Age | undefined
        -World()
        +registerRegion(region: Region) void
        +proclaimNewAge(age: Age) void
    }

    class Age {
        +readonly name: string
        +orderTitle: string
        +readonly sovereign: Being
        +readonly capital: Region
        +readonly union: Union | undefined
        +readonly patronGod: OuterGod | undefined
    }

    class Union {
        +readonly vowTitle: string
        +readonly sovereign: Being
        +readonly consort: Being
    }

    class Region {
        +readonly name: string
        +biome: string
        +readonly dangerTier: number
        +readonly majorStructure: MajorStructure
        +mainStructure: MajorStructure
        +shardbearer: Demigod | undefined
        +isSealedByThorns: boolean
    }

    class MajorStructure {
        +readonly name: string
        +structureType: string
        +isLegacyDungeon: boolean
        +readonly region: Region | undefined
    }

    class Demigod {
        +lineageType: string
    }

    class OuterGod {
        +governedStatus: StatusEffect | undefined
        +readonly observedEmpyreans: Being[]
        +governedEffect: StatusEffect | undefined
        +vessel: Being | undefined
        +cosmicInfluence: string
        +chooseShadow(shadow: Beast) Beast
        +chooseEmpyrean(candidate: Being, shadow: Beast) void
        +update(subject: Combatant, event: BeingEvent) void
    }

    World "1" --> "0..1" Age : currentAge
    World "1" --> "0..*" Region : regions
    Age "1" --> "1" Region : capital
    Age "1" --> "0..1" Union : union
    Age "1" --> "0..1" OuterGod : patronGod
    Region "0..1" --> "1" MajorStructure : majorStructure
    Region "1" --> "0..1" Demigod : shardbearer
```

</details>

---

### 2. Template Method

**Intent:** define the skeleton of an algorithm in a base class, deferring some steps to subclasses.

**In this project:** two real instances.

| Skeleton (template) | Fixed order | Hooks overridden by subclasses | File |
|---|---|---|---|
| `Being.executeTurn(target)` | `prepare()` → `performAction()` → `recover()` | `prepare`, `performAction`, `recover` | `beings/Being.ts` |
| `Consumable.use(actor, target)` | `canConsume()` → `produceEffects()` → `onConsumed()` | `canConsume`, `produceEffects` (abstract), `onConsumed` | `items/consumables/Consumable.ts` |

Concrete consumables: `CrimsonFlask`, `CeruleanFlask`, `WondrousPhysickFlask`, `Bolus`, `Grease`, `ThrowingKnife`, `ThrowingPot`, `CuredMeatAndLiver`, `PerfumeConsumable`, `GlintstoneAndGravityTool`, among others.

> ℹ️ `UpgradeMaterial.enhance()` also runs a fixed 5-step sequence (validate → spend runes → remove materials → advance progress → `onUpgraded`). Its variable steps are provided by the `Upgradeable` target rather than by subclasses of the material, so it is described as a *template-style algorithm with delegated hooks*, not as a textbook Template Method.

**Why it fits:** the order of a turn (tick statuses → act → recover) and the order of item use must never change, but *what* happens inside each step varies by being or item.

> The turn skeleton `Being.executeTurn()` is shown in the [Anatomy of a turn](#anatomy-of-a-turn) sequence diagram and in diagram 03 (class `Being`). Diagram 06 covers `Consumable.use()` and its subclasses.

<details open>
<summary><b>Template Method — items and consumables</b> — <code>DesingPatterns-SubDiagrams/06-items-consumables-template-method.mmd</code></summary>

```mermaid
classDiagram
    direction TB

    note for UpgradeMaterial "enhance: 1. check canAccept, progress.canAdvance & payer.inventory.has → 2. payer.wallet.spend(getRuneCost) → 3. payer.inventory.remove → 4. progress.advance(record) → 5. onUpgraded(material)"

    class Item {
        <<abstract>>
        +readonly id: string
        +readonly kind: ItemKind
        +readonly name: string
        +readonly description: string
        +readonly maxStack: number
        +readonly runeValue: number
        +readonly requiresResting: boolean | undefined
    }

    class Upgradeable {
        <<interface>>
        +progress: UpgradeProgress
        +canAccept(material: UpgradeMaterial) boolean
        +getRuneCost(material: UpgradeMaterial) number
        +getRequiredQuantity(material: UpgradeMaterial) number
        +onUpgraded(material: UpgradeMaterial) void
    }

    class UpgradeProgress {
        +level: number
        +maxLevel: number
        +history: UpgradeRecord[]
        +canAdvance() boolean
        +advance(record: UpgradeRecord) void
    }

    class UpgradeRecord {
        +targetLevel: number
        +runeCost: number
        +timestamp: number
    }

    class Equipment {
        <<abstract>>
        +weight: number
    }

    class HandEquipment {
        <<abstract>>
        +baseUpgradeRuneCost: number
        +canAccept(material: UpgradeMaterial) boolean
        +getRuneCost(material: UpgradeMaterial) number
        +getRequiredQuantity(material: UpgradeMaterial) number
        +onUpgraded(material: UpgradeMaterial) void
    }

    class Armor {
        +poise: number
        +damageNegation: Map~DamageType, number~
        +resistance: Map~StatusEffect, number~
    }

    class Talisman {
    }

    class Ammunition {
        +baseDamage: number
    }

    class Material {
        <<abstract>>
    }

    class CraftingMaterial {
        +readonly materialKind: CraftingMaterialKind
        +rarityTier: number
    }

    class UpgradeMaterial {
        +category: UpgradeCategory
        +tier: number
        +isFinal: boolean
        +trackKind?: TrackKind
        +enhance(target: Upgradeable, payer: Being) boolean
    }

    class CrystalTear {
    }

    class Consumable {
        <<abstract>>
        +use(actor: Combatant, target: Combatant) Effect[]
        #canConsume(actor: Combatant) boolean
        #produceEffects(actor: Combatant, target: Combatant)* Effect[]
        #onConsumed(actor: Combatant) void
    }

    class ExpendableConsumable {
        <<abstract>>
        #onConsumed(actor: Combatant) void
    }

    class Bolus {
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class Grease {
        +durationTurns: number
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class ThrowingKnife {
        +scalingFactor: number
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class CuredMeatAndLiver {
        +durationTurns: number
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class GlintstoneAndGravityTool {
        +projectileCount: number
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class ReusableConsumable {
        <<abstract>>
        #canConsume(actor: Combatant) boolean
        #onConsumed(actor: Combatant) void
    }

    class Flask {
        <<abstract>>
        +charges: number
        +maxCharges: number
        +potencyMultiplier: number
        +replenish() void
        +canAccept(material: UpgradeMaterial) boolean
        +getRuneCost(material: UpgradeMaterial) number
        +getRequiredQuantity(material: UpgradeMaterial) number
        +onUpgraded(material: UpgradeMaterial) void
    }

    class CrimsonFlask {
        +baseHealAmount: number
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class CeruleanFlask {
        +baseFpRestoreAmount: number
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class WondrousPhysickFlask {
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class CraftableContainer {
        <<abstract>>
        +charges: number
        +maxCharges: number
    }

    class ThrowingPot {
        +containerTier: string
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class PerfumeConsumable {
        +areaRadius: number
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class ReusableTool {
        +cooldownTurns: number
        +cost: ResourceCost
        +baseDamage: number
        +damageType: DamageType
        +applications: readonly StatusApplication[]
        +remainingCooldown: number
        #produceEffects(actor: Combatant, target: Combatant) Effect[]
    }

    class SpiritAsh {
        +materialize(factory: SpiritFactory) Spirit
        +canAccept(material: UpgradeMaterial) boolean
        +getRuneCost(material: UpgradeMaterial) number
        +getRequiredQuantity(material: UpgradeMaterial) number
        +onUpgraded(material: UpgradeMaterial) void
    }

    class AshOfWarItem {
        +grantsAffinity: string
    }

    class KeyItem {
        +category: KeyItemCategory
        +runeYield: number
        +isRestored: boolean
    }

    class Unlockable {
        <<interface>>
        +unlockFor(bearer: Being) void
    }

    class RecipeUnlock {
        +recipeId: string
        +unlockFor(bearer: Being) void
    }

    class InfusionUnlock {
        +affinityName: string
        +unlockFor(bearer: Being) void
    }

    class StockUnlock {
        +itemId: string
        +unlockFor(bearer: Being) void
    }

    Unlockable <|.. RecipeUnlock
    Unlockable <|.. InfusionUnlock
    Unlockable <|.. StockUnlock
    Item <|-- Equipment
    Equipment <|-- HandEquipment
    Equipment <|-- Armor
    Equipment <|-- Talisman
    Equipment <|-- Ammunition
    Item <|-- Consumable
    Consumable <|-- ExpendableConsumable
    ExpendableConsumable <|-- Bolus
    ExpendableConsumable <|-- Grease
    ExpendableConsumable <|-- ThrowingKnife
    ExpendableConsumable <|-- CuredMeatAndLiver
    ExpendableConsumable <|-- GlintstoneAndGravityTool
    Consumable <|-- ReusableConsumable
    ReusableConsumable <|-- Flask
    Flask <|-- CrimsonFlask
    Flask <|-- CeruleanFlask
    Flask <|-- WondrousPhysickFlask
    ReusableConsumable <|-- CraftableContainer
    CraftableContainer <|-- ThrowingPot
    CraftableContainer <|-- PerfumeConsumable
    ReusableConsumable <|-- ReusableTool
    Item <|-- Material
    Material <|-- CraftingMaterial
    Material <|-- UpgradeMaterial
    Material <|-- CrystalTear
    Item <|-- SpiritAsh
    Item <|-- AshOfWarItem
    Item <|-- KeyItem
    Upgradeable <|.. HandEquipment
    Upgradeable <|.. Flask
    Upgradeable <|.. SpiritAsh
    HandEquipment "1" *-- "1" UpgradeProgress : progress
    Flask "1" *-- "1" UpgradeProgress : progress
    SpiritAsh "1" *-- "1" UpgradeProgress : progress
    UpgradeProgress "1" *-- "0..*" UpgradeRecord : history
    UpgradeRecord "1" --> "1" UpgradeMaterial : material
    UpgradeMaterial ..> Upgradeable : enhances
    UpgradeMaterial ..> UpgradeRecord : creates
    KeyItem "1" --> "0..*" Unlockable : unlocks
    WondrousPhysickFlask "1" o-- "0..2" CrystalTear : mixes
```

</details>

---

### 3. Decorator

**Intent:** attach additional responsibilities to an object dynamically, as a flexible alternative to subclassing.

**In this project:** two independent decorator hierarchies.

| Hierarchy | Component interface | Abstract decorator | Concrete decorators |
|---|---|---|---|
| **Form** (beings) | `Combatant` | `FormDecorator` | `ApotheosisDecorator` (divine title, attribute multiplier, extra moves), `OuterGodAvatarDecorator` (emanates status buildup on every action) |
| **Weapon** (damage) | `DamageSource` | `WeaponDecorator` | `BloodAffinityDecorator`, `FireGreaseDecorator` (temporary elemental damage and status applications) |

**Key detail:** `FormDecorator` delegates every `Combatant` member to the wrapped object by default (including `attach`/`detach`), and `Being` itself is the base component (`Being implements Combatant`). Decorators can be stacked.

**Why it fits:** a being can ascend or channel an Outer God, and a weapon can be coated with fire, at runtime and in combination, without creating a class per combination.

> The weapon decorators (`WeaponDecorator`, `BloodAffinityDecorator`, `FireGreaseDecorator`) are in diagram 05, shown under [Strategy](#6-strategy).

<details open>
<summary><b>Decorator — being hierarchy and `FormDecorator`</b> — <code>DesingPatterns-SubDiagrams/03-beings-hierarchy-decorator.mmd</code></summary>

```mermaid
classDiagram
    direction TB

    note for Being "executeTurn: prepare() → performAction() → recover() | receiveDamage: vitals.receive → DamagedEvent → statuses.applyBuildup → FallenState if HP = 0 → PoiseBrokenEvent and StaggeredState if poise newly breaks and the Being survives"
    note for FormDecorator "Combatant properties delegate to wrapped by default; executeTurn composes prepare(), performAction(), and recover()"

    class Combatant {
        <<interface>>
        +readonly name: string
        +readonly core: Being
        +readonly vitals: Vitals
        +readonly attributes: Attributes
        +readonly effectiveAttributes: Attributes
        +readonly combatStrategy: CombatStrategy | undefined
        +executeTurn(target: Combatant) void
        +prepare() void
        +performAction(target: Combatant) void
        +recover() void
        +receiveDamage(packet: DamagePacket) void
        +attach(observer: BeingObserver) void
        +detach(observer: BeingObserver) void
    }

    class Being {
        <<abstract>>
        +name: string
        +description: string
        +runeDrop: number
        +readonly baseAttributes: Attributes
        +readonly vitals: Vitals
        +readonly loadout: Loadout
        +readonly inventory: Inventory
        +readonly wallet: Wallet
        +readonly statuses: StatusTracker
        +readonly unlockedRecipes: string[]
        +readonly unlockedInfusions: string[]
        +readonly unlockedStock: string[]
        +activeModifiers: Modifier[]
        +state: BeingState
        +faction: Faction | undefined
        +empyreanRole: EmpyreanRole | undefined
        +combatStrategy: CombatStrategy | undefined
        +readonly attributes: Attributes
        +readonly effectiveAttributes: Attributes
        #readonly observers: BeingObserver[]
        +executeTurn(target: Combatant) void
        +prepare() void
        +performAction(target: Combatant) void
        +recover() void
        +receiveDamage(packet: DamagePacket) void
        +changeState(state: BeingState) void
        +createFallenState(cause: string) FallenState
        +notifyObservers(event: BeingEvent) void
        +attach(observer: BeingObserver) void
        +detach(observer: BeingObserver) void
    }

    class FormDecorator {
        <<abstract>>
        +readonly wrapped: Combatant
        +readonly core: Being
        +readonly name: string
        +readonly vitals: Vitals
        +readonly attributes: Attributes
        +readonly effectiveAttributes: Attributes
        +readonly combatStrategy: CombatStrategy | undefined
        +executeTurn(target: Combatant) void
        +prepare() void
        +performAction(target: Combatant) void
        +recover() void
        +receiveDamage(packet: DamagePacket) void
        +attach(observer: BeingObserver) void
        +detach(observer: BeingObserver) void
    }

    class ApotheosisDecorator {
        +readonly ascendedTitle: string
        +readonly powerMultiplier: number
        +readonly extraOptions: readonly WeightedOption[]
        +readonly name: string
        +readonly effectiveAttributes: Attributes
        +readonly combatStrategy: CombatStrategy | undefined
    }

    class OuterGodAvatarDecorator {
        +readonly emanates: StatusApplication
        +performAction(target: Combatant) void
    }

    class Faction {
        +name: string
        +isHostileTo(other: Faction) boolean
    }

    class EmpyreanRole {
    }

    class Divinity {
        <<abstract>>
        +domain: string
        +receiveDamage(packet: DamagePacket) void
    }

    class Demigod {
        +lineageType: string
    }

    class OuterGod {
        +governedStatus: StatusEffect | undefined
        +readonly observedEmpyreans: Being[]
        +governedEffect: StatusEffect | undefined
        +vessel: Being | undefined
        +cosmicInfluence: string
        +chooseShadow(shadow: Beast) Beast
        +chooseEmpyrean(candidate: Being, shadow: Beast) void
        +update(subject: Combatant, event: BeingEvent) void
    }

    class Mortal {
        <<abstract>>
        +origin: string
    }

    class Human {
        +isTarnished: boolean
        +graceSight: boolean
    }

    class Giant {
        +flameCurse: boolean
        +fellGodVessel: boolean
    }

    class DemiHuman {
        +packRole: string
        +nocturnalFrenzy: boolean
    }

    class Omen {
        +hornCount: number
        +hasOmenBairn: boolean
    }

    class Misbegotten {
        +crucibleAspect: string
        +isEnslaved: boolean
    }

    class Dragon {
        <<abstract>>
        +element: DamageType
    }

    class AncientDragon {
        +scaleType: string
        +lightningColor: string
    }

    class Dragonkin {
        +iceLightningAffinity: number
        +hasWings: boolean
    }

    class Undead {
        <<abstract>>
        +deathAffinity: number
    }

    class Skeleton {
        +createFallenState(cause: string) FallenState
    }

    class DeathBird {
        +ghostflameIntensity: number
        +riteRole: string
    }

    class Construct {
        <<abstract>>
        +powerSource: string
    }

    class Albinauric {
        +generation: number
    }

    class Golem {
        +material: string
        +weakSpot: string
    }

    class Puppet {
        +soulIntact: boolean
        +starlightPotency: number
    }

    class Beast {
        <<abstract>>
        +isCorrupted: boolean
    }

    class Wildlife {
        +habitat: string
    }

    class DivineBeast {
        +isCrucibleTouched: boolean
        +tempestElement: DamageType
    }

    class Spirit {
    }

    class SpiritTemplate {
        +id: string
        +name: string
        +maxHp: number
        +options: WeightedOption[]
    }

    Combatant <|.. Being
    Being "1" *-- "0..1" EmpyreanRole : empyreanRole
    Being "0..*" --> "0..1" Faction : faction
    EmpyreanRole "1" --> "1" Beast : shadow
    EmpyreanRole "1" --> "1" OuterGod : chosenBy
    Combatant <|.. FormDecorator
    FormDecorator "1" o-- "1" Combatant : wrapped
    FormDecorator "1" --> "1" Being : core
    FormDecorator <|-- ApotheosisDecorator
    FormDecorator <|-- OuterGodAvatarDecorator
    Faction "0..*" --> "0..*" Faction : hostileTo
    Being <|-- Divinity
    Divinity <|-- OuterGod
    Divinity <|-- Demigod
    Being <|-- Mortal
    Mortal <|-- Human
    Mortal <|-- Giant
    Mortal <|-- DemiHuman
    Mortal <|-- Omen
    Mortal <|-- Misbegotten
    Being <|-- Dragon
    Dragon <|-- AncientDragon
    Dragon <|-- Dragonkin
    Being <|-- Undead
    Undead <|-- Skeleton
    Undead <|-- DeathBird
    Being <|-- Construct
    Construct <|-- Albinauric
    Construct <|-- Golem
    Construct <|-- Puppet
    Being <|-- Spirit
    Being <|-- Beast
    Beast <|-- Wildlife
    Beast <|-- DivineBeast
    OuterGod "0..*" --> "0..*" Being : observedEmpyreans
    Demigod "0..*" --> "0..2" Being : descends from
    Construct "0..*" --> "0..1" Being : created by
    Spirit "0..*" --> "0..1" Being : remnant of
```

</details>

---

### 4. State

**Intent:** let an object alter its behavior when its internal state changes.

**In this project:** two independent state machines.

| Context | State interface | Concrete states | Behavior that changes |
|---|---|---|---|
| `Being` | `BeingState` (`canAct()`, `handlePhase(being)`) | `NormalState`, `StaggeredState`, `FallenState` | Whether the being can act; timers; recovery of poise; revival countdown. |
| `Weapon` | `WeaponUpgradeState` (`stamp(packet)`, `onUpgrade(weapon, material)`) | `MortalForgedState`, `GodSlayingState` | Whether outgoing damage is stamped `godSlaying`; promotion at the final forging tier. |

**Transitions (being):**

- `Normal → Staggered` when poise breaks and the being survives;
- `Normal/Staggered → Fallen` when HP reaches 0 (or via Death Blight);
- `Staggered → Normal` after the stagger timer expires (poise resets);
- `Fallen → Normal` only if it has a revival countdown (permanent otherwise).

**Transitions (weapon):** `MortalForgedState → GodSlayingState` when the weapon is upgraded with a final stone (`material.isFinal`) or reaches its maximum level (Standard +25 / Somber +10).

**Why it fits:** `Being` and `Weapon` stay free of long `if (state === …)` chains; each state owns its own rules.

> The weapon state machine (`WeaponUpgradeState`, `MortalForgedState`, `GodSlayingState`) is in diagram 05, shown under [Strategy](#6-strategy).

<details open>
<summary><b>State — states, status effects and events</b> — <code>DesingPatterns-SubDiagrams/04-states-status-observer.mmd</code></summary>

```mermaid
classDiagram
    direction TB

    note for Being "executeTurn: prepare() → performAction() → recover() | receiveDamage: vitals.receive → DamagedEvent → statuses.applyBuildup → FallenState if HP = 0 → PoiseBrokenEvent and StaggeredState if poise newly breaks and the Being survives"

    class Being {
        <<abstract>>
        +name: string
        +description: string
        +runeDrop: number
        +readonly baseAttributes: Attributes
        +readonly vitals: Vitals
        +readonly loadout: Loadout
        +readonly inventory: Inventory
        +readonly wallet: Wallet
        +readonly statuses: StatusTracker
        +readonly unlockedRecipes: string[]
        +readonly unlockedInfusions: string[]
        +readonly unlockedStock: string[]
        +activeModifiers: Modifier[]
        +state: BeingState
        +faction: Faction | undefined
        +empyreanRole: EmpyreanRole | undefined
        +combatStrategy: CombatStrategy | undefined
        +readonly attributes: Attributes
        +readonly effectiveAttributes: Attributes
        #readonly observers: BeingObserver[]
        +executeTurn(target: Combatant) void
        +prepare() void
        +performAction(target: Combatant) void
        +recover() void
        +receiveDamage(packet: DamagePacket) void
        +changeState(state: BeingState) void
        +createFallenState(cause: string) FallenState
        +notifyObservers(event: BeingEvent) void
        +attach(observer: BeingObserver) void
        +detach(observer: BeingObserver) void
    }

    class BeingState {
        <<interface>>
        +canAct() boolean
        +handlePhase(being: Being) BeingState
    }

    class NormalState {
        +defenseMultiplier: number
        +canAct() boolean
        +handlePhase(being: Being) BeingState
    }

    class StaggeredState {
        +remainingTurns: number
        +canAct() boolean
        +handlePhase(being: Being) BeingState
    }

    class FallenState {
        +revivesAfterTurns: number
        +deathCause: string
        +canAct() boolean
        +handlePhase(being: Being) BeingState
    }

    class BeingObserver {
        <<interface>>
        +update(subject: Combatant, event: BeingEvent) void
    }

    class OuterGod {
        +governedStatus: StatusEffect | undefined
        +readonly observedEmpyreans: Being[]
        +governedEffect: StatusEffect | undefined
        +vessel: Being | undefined
        +cosmicInfluence: string
        +chooseShadow(shadow: Beast) Beast
        +chooseEmpyrean(candidate: Being, shadow: Beast) void
        +update(subject: Combatant, event: BeingEvent) void
    }

    class Emissary {
        +update(subject: Combatant, event: BeingEvent) void
    }

    class EmissaryTemplate {
        +id: string
        +vesselForm: string
        +divineDirective: string
    }

    class BeingEvent {
        <<abstract>>
        +readonly timestamp: number
    }

    class DamagedEvent {
        +readonly packet: DamagePacket
    }

    class PoiseBrokenEvent {
    }

    class StateChangedEvent {
        +readonly from: BeingState
        +readonly to: BeingState
    }

    class FallenEvent {
        +readonly cause: string
    }

    class StatusTracker {
        +applyBuildup(application: StatusApplication, target: Being) void
        +cure(effect: StatusEffect) void
        +tick(target: Being) void
    }

    class EffectMeter {
        +currentBuildup: number
        +remainingTurns: number
        +isProcced: boolean
    }

    class StatusApplication {
        +buildup: number
    }

    class StatusEffectRegistry {
        +readonly effects: Map~string, StatusEffect~
        +register(effect: StatusEffect) void
        +get(name: string) StatusEffect
    }

    class StatusEffect {
        <<abstract>>
        +name: string
        +buildupThreshold: number
        +defaultDuration: number
        +canAffect(target: Being) boolean
        +onProc(target: Being)* void
        +onTick(target: Being) void
    }

    class Hemorrhage {
        +percentMaxHpDamage: number
        +onProc(target: Being) void
    }

    class Frostbite {
        +percentMaxHpDamage: number
        +defenseReduction: number
        +onProc(target: Being) void
    }

    class Poison {
        +damagePerTurn: number
        +onProc(target: Being) void
        +onTick(target: Being) void
    }

    class ScarletRot {
        +percentDamagePerTurn: number
        +onProc(target: Being) void
        +onTick(target: Being) void
    }

    class DestinedDeath {
        +maxHpReduction: number
        +percentDamagePerTurn: number
        +minHpFloor: number
        +onProc(target: Being) void
        +onTick(target: Being) void
    }

    class Madness {
        +fpDrain: number
        +staggerTurns: number
        +canAffect(target: Being) boolean
        +onProc(target: Being) void
    }

    class Sleep {
        +sleepTurns: number
        +onProc(target: Being) void
        +onTick(target: Being) void
    }

    class DeathBlight {
        +canAffect(target: Being) boolean
        +onProc(target: Being) void
    }

    Being "1" *-- "1" StatusTracker : statuses
    StatusTracker "1" *-- "0..*" EffectMeter : meters
    EffectMeter "1" --> "1" StatusEffect : definition
    OuterGod "0..*" --> "0..1" StatusEffect : governedEffect
    Being <|-- Emissary
    Emissary "1" --> "1" EmissaryTemplate : template
    EmissaryTemplate "1" --> "1" OuterGod : serves
    StatusEffectRegistry "1" o-- "0..*" StatusEffect : shares
    StatusApplication "1" --> "1" StatusEffect : effect
    StatusEffect <|-- Hemorrhage
    StatusEffect <|-- Frostbite
    StatusEffect <|-- Poison
    StatusEffect <|-- ScarletRot
    StatusEffect <|-- DestinedDeath
    StatusEffect <|-- Madness
    StatusEffect <|-- Sleep
    StatusEffect <|-- DeathBlight
    Being "1" *-- "1" BeingState : state
    BeingState <|.. NormalState
    BeingState <|.. StaggeredState
    BeingState <|.. FallenState
    BeingEvent <|-- DamagedEvent
    BeingEvent <|-- FallenEvent
    BeingEvent <|-- StateChangedEvent
    BeingEvent <|-- PoiseBrokenEvent
    Being ..> BeingEvent : emits
    Being "1" o-- "0..*" BeingObserver : observers
    BeingObserver <|.. OuterGod
    BeingObserver <|.. Emissary
    OuterGod "0..*" --> "0..*" Being : observedEmpyreans
    Emissary "0..*" --> "1" OuterGod : serves
```

</details>

---

### 5. Observer

**Intent:** define a one-to-many dependency so that when one object changes state, its dependents are notified automatically.

**In this project:**

| Role | Class / file |
|---|---|
| Subject | `Being` — `attach()`, `detach()`, `notifyObservers(event)` (`FormDecorator` forwards them to the wrapped combatant) |
| Observer interface | `observers/BeingObserver.ts` — `update(subject, event)` |
| Events | `events/` — `DamagedEvent`, `FallenEvent`, `PoiseBrokenEvent`, `StateChangedEvent` (base: `BeingEvent`) |
| Concrete observers | `Emissary` (divine messenger translating its patron's directive), `OuterGod` (attaches itself to the candidates it chooses in `chooseEmpyrean`), and the narrative/telemetry observers used by `main.ts` and the web simulator |

**Why it fits:** a `Being` does not know who is watching it. The narrative log, the divine emissaries and the web UI react to combat events without any change to the domain classes.

> The Observer participants (`BeingObserver`, `BeingEvent` and its four subclasses, `Being`, `Emissary`, `OuterGod`) are drawn in diagram 04 — see the [State](#4-state) section above, which shares it.

---

### 6. Strategy

**Intent:** define a family of algorithms, encapsulate each one and make them interchangeable.

**In this project:** two families.

| Family | Interface | Concrete strategies |
|---|---|---|
| **Combat** (how a being chooses its next action) | `CombatStrategy.selectAction(actor, target)` | `LightAttackStrategy`, `HeavyAttackStrategy`, `WeaponArtStrategy`, `RangedStrategy`, `SorceryStrategy`, `IncantationStrategy`, `BreathStrategy`, `SummonStrategy`, plus the abstract bases `MeleeStrategy` and `MagicStrategy` |
| **Forging** (rules of an upgrade path) | `ForgeTrack` | `StandardForgeTrack` (25 levels, infusable), `SomberForgeTrack` (10 levels, non-infusable) |

The combat strategy is stored in `Being.combatStrategy` and can be swapped at runtime (for example, boss phase changes).

**Why it fits:** behavior is data. A boss or a summoned spirit is defined by *which strategies* it uses, not by subclasses.

<details open>
<summary><b>Strategy and Composite — combat strategies</b> — <code>DesingPatterns-SubDiagrams/07-combat-strategy-composite.mmd</code></summary>

```mermaid
classDiagram
    direction TB

    class CombatStrategy {
        <<interface>>
        +selectAction(actor: Combatant, target: Combatant) CombatCommand
    }

    class CompositeStrategy {
        +selectAction(actor: Combatant, target: Combatant) CombatCommand
    }

    class WeightedOption {
        +weight: number
        +applies(actor: Combatant, target: Combatant) boolean
    }

    class RandomGenerator {
        <<interface>>
        +next() number
    }

    class SeededRandomGenerator {
        +seed: number
        +next() number
    }

    class MeleeStrategy {
        <<abstract>>
        #getArmedWeapon(actor: Combatant) Weapon
    }

    class LightAttackStrategy {
        +selectAction(actor: Combatant, target: Combatant) CombatCommand
    }

    class HeavyAttackStrategy {
        +selectAction(actor: Combatant, target: Combatant) CombatCommand
    }

    class WeaponArtStrategy {
        +selectAction(actor: Combatant, target: Combatant) CombatCommand
    }

    class RangedStrategy {
        +selectAction(actor: Combatant, target: Combatant) CombatCommand
    }

    class MagicStrategy {
        <<abstract>>
        #getCatalyst(actor: Combatant) Catalyst
    }

    class SorceryStrategy {
        +selectAction(actor: Combatant, target: Combatant) CombatCommand
    }

    class IncantationStrategy {
        +selectAction(actor: Combatant, target: Combatant) CombatCommand
    }

    class BreathStrategy {
        +selectAction(actor: Combatant, target: Combatant) CombatCommand
    }

    class SummonStrategy {
        +spiritBellRequired: boolean
        +selectAction(actor: Combatant, target: Combatant) CombatCommand
    }

    CombatStrategy <|.. CompositeStrategy
    CompositeStrategy "1" *-- "1..*" WeightedOption : options
    CompositeStrategy "1" --> "1" RandomGenerator : rng
    WeightedOption "1" --> "1" CombatStrategy : strategy
    RandomGenerator <|.. SeededRandomGenerator
    CombatStrategy <|.. MeleeStrategy
    MeleeStrategy <|-- LightAttackStrategy
    MeleeStrategy <|-- HeavyAttackStrategy
    MeleeStrategy <|-- WeaponArtStrategy
    CombatStrategy <|.. RangedStrategy
    CombatStrategy <|.. MagicStrategy
    MagicStrategy <|-- SorceryStrategy
    MagicStrategy <|-- IncantationStrategy
    CombatStrategy <|.. BreathStrategy
    CombatStrategy <|.. SummonStrategy
```

</details>

<details open>
<summary><b>Forging Strategy, weapon State and weapon Decorator — weapons</b> — <code>DesingPatterns-SubDiagrams/05-weapons-forging-strategy-state-decorator.mmd</code></summary>

```mermaid
classDiagram
    direction TB

    class DamageSource {
        <<interface>>
        +calculateDamage(stats: Attributes) DamagePacket
        +readonly cost: ResourceCost
    }

    class HandEquipment {
        <<abstract>>
        +baseUpgradeRuneCost: number
        +canAccept(material: UpgradeMaterial) boolean
        +getRuneCost(material: UpgradeMaterial) number
        +getRequiredQuantity(material: UpgradeMaterial) number
        +onUpgraded(material: UpgradeMaterial) void
    }

    class Weapon {
        <<abstract>>
        #readonly basePhysicalDamage: number
        +changeUpgradeState(state: WeaponUpgradeState) void
        +calculateDamage(stats: Attributes) DamagePacket
        +readonly cost: ResourceCost
        +onUpgraded(material: UpgradeMaterial) void
    }

    class MeleeWeapon {
        +reach: number
        +canTwoHand: boolean
        +twoHandedStrengthMultiplier: number
        +getEffectiveStrength(baseStrength: number, isTwoHanding: boolean) number
    }

    class RangedWeapon {
        +range: number
    }

    class Catalyst {
    }

    class Shield {
        +guardBoost: number
    }

    class WeaponDecorator {
        <<abstract>>
        +calculateDamage(stats: Attributes)* DamagePacket
        +readonly cost: ResourceCost
    }

    class BloodAffinityDecorator {
        -arcaneScaling: number
        +calculateDamage(stats: Attributes) DamagePacket
    }

    class FireGreaseDecorator {
        +calculateDamage(stats: Attributes) DamagePacket
    }

    class ForgeTrack {
        <<interface>>
        +kind: TrackKind
        +maxLevel: number
        +isInfusable() boolean
        +canAccept(material: UpgradeMaterial, currentLevel: number) boolean
        +getRequiredStoneQuantity(currentLevel: number) number
        +calculateRuneCost(targetLevel: number, baseCost: number) number
    }

    class StandardForgeTrack {
        +kind: TrackKind
        +maxLevel: number
        +isInfusable() boolean
        +canAccept(material: UpgradeMaterial, currentLevel: number) boolean
        +getRequiredStoneQuantity(currentLevel: number) number
        +calculateRuneCost(targetLevel: number, baseCost: number) number
    }

    class SomberForgeTrack {
        +kind: TrackKind
        +maxLevel: number
        +isInfusable() boolean
        +canAccept(material: UpgradeMaterial, currentLevel: number) boolean
        +getRequiredStoneQuantity(currentLevel: number) number
        +calculateRuneCost(targetLevel: number, baseCost: number) number
    }

    class WeaponUpgradeState {
        <<interface>>
        +stamp(packet: DamagePacket) DamagePacket
        +onUpgrade(weapon: Weapon, material: UpgradeMaterial) void
    }

    class MortalForgedState {
        +stamp(packet: DamagePacket) DamagePacket
        +onUpgrade(weapon: Weapon, material: UpgradeMaterial) void
    }

    class GodSlayingState {
        +stamp(packet: DamagePacket) DamagePacket
        +onUpgrade(weapon: Weapon, material: UpgradeMaterial) void
    }

    class ScalingProfile {
        +grades: ReadonlyMap~AttributeName, Grade~
        +calculateBonus(baseDamage: number, stats: Attributes) number
    }

    class Skill {
        +name: string
        +damageMultiplier: number
    }

    class Spell {
        <<abstract>>
        +name: string
        +motionValue: number
        +slotsRequired: number
    }

    class Sorcery {
        +school: string
    }

    class Incantation {
        +tradition: string
    }

    HandEquipment <|-- Weapon
    HandEquipment <|-- Shield
    HandEquipment <|-- Catalyst
    HandEquipment "0..*" o-- "1" ForgeTrack : track
    ForgeTrack <|.. StandardForgeTrack
    ForgeTrack <|.. SomberForgeTrack
    DamageSource <|.. Weapon
    Weapon "1" *-- "1" ScalingProfile : scaling
    Weapon "1" *-- "1" WeaponUpgradeState : upgradeState
    Catalyst "1" *-- "1" ScalingProfile : scaling
    WeaponUpgradeState <|.. MortalForgedState
    WeaponUpgradeState <|.. GodSlayingState
    Weapon <|-- MeleeWeapon
    Weapon <|-- RangedWeapon
    DamageSource <|.. WeaponDecorator
    WeaponDecorator "1" o-- "1" DamageSource : wraps
    WeaponDecorator <|-- BloodAffinityDecorator
    WeaponDecorator <|-- FireGreaseDecorator
    Weapon "1" o-- "0..1" Skill : equips
    Spell <|-- Sorcery
    Spell <|-- Incantation
```

</details>

---

### 7. Composite

**Intent:** compose objects into tree structures and let clients treat individual objects and compositions uniformly.

**In this project:**

| Role | Class / file |
|---|---|
| Component | `CombatStrategy` |
| Leaf | `LightAttackStrategy`, `HeavyAttackStrategy`, `SorceryStrategy`, … |
| Composite | `CompositeStrategy` — holds `WeightedOption[]` and a `RandomGenerator` |
| Child wrapper | `WeightedOption` — `{ strategy, weight, applies(actor, target) }` |
| Randomness | `RandomGenerator` ← `SeededRandomGenerator` (deterministic) |

**How it works:** `CompositeStrategy.selectAction()` filters the options that currently apply, picks one proportionally to its weight and delegates to it. Since a child is itself a `CombatStrategy`, a composite can contain other composites (for example, boss phases).

**Why it fits:** a complex boss moveset is built by composition, and the caller (`Being.performAction`) never knows whether it is talking to a single strategy or a whole tree.

> `CompositeStrategy`, `WeightedOption` and `RandomGenerator` are drawn in diagram 07 — see the [Strategy](#6-strategy) section above, which shares it.

---

### 8. Command

**Intent:** encapsulate a request as an object, letting you parameterize clients with different requests.

**In this project:**

| Role | Class / file |
|---|---|
| Command interface | `combat/CombatCommand.ts` — `execute(actor, target): ActionResult` |
| Concrete commands | `WeaponAttackCommand`, `RangedAttackCommand`, `CastSorceryCommand`, `CastIncantationCommand`, `AshOfWarCommand`, `BreathAttackCommand`, `SummonSpiritCommand`, `UseConsumableCommand` |
| Result | `ActionResult` — a list of `Effect`s plus the `ResourceCost` |
| Effects | `effects/` — `Effect.apply()`; `DamageEffect`, `HealEffect`, `SummonEffect` |
| Invoker | `Being.performAction()` |

**Flow:** *decide* (Strategy) → *execute* (Command, which spends resources and builds the effects) → *apply* (Effect). Each step can be tested and reused on its own.

**Why it fits:** attacks, spells, breath, summons and item use share one execution contract, and an action that cannot be paid for simply returns an empty result.

<details open>
<summary><b>Command and Effect — combat commands</b> — <code>DesingPatterns-SubDiagrams/08-combat-command-effects.mmd</code></summary>

```mermaid
classDiagram
    direction TB

    class CombatCommand {
        <<interface>>
        +execute(actor: Combatant, target: Combatant) ActionResult
    }

    class ActionResult {
        +effects: readonly Effect[]
        +cost: ResourceCost
    }

    class WeaponAttackCommand {
        -motionValue: number
        -staminaMultiplier: number
        -speedMultiplier: number
        -chargeMultiplier: number
        -poiseDamage: number
        +execute(actor: Combatant, target: Combatant) ActionResult
    }

    class RangedAttackCommand {
        -headshotMultiplier: number
        -aimPrecision: number
        +execute(actor: Combatant, target: Combatant) ActionResult
    }

    class AshOfWarCommand {
        +execute(actor: Combatant, target: Combatant) ActionResult
    }

    class CastSorceryCommand {
        +execute(actor: Combatant, target: Combatant) ActionResult
    }

    class CastIncantationCommand {
        +execute(actor: Combatant, target: Combatant) ActionResult
    }

    class BreathAttackCommand {
        -areaRadius: number
        -baseDamage: number
        +execute(actor: Combatant, target: Combatant) ActionResult
    }

    class SummonSpiritCommand {
        +execute(actor: Combatant, target: Combatant) ActionResult
    }

    class UseConsumableCommand {
        +execute(actor: Combatant, target: Combatant) ActionResult
    }

    class Effect {
        <<interface>>
        +apply(actor: Combatant, target: Combatant) void
    }

    class DamageEffect {
        +apply(actor: Combatant, target: Combatant) void
    }

    class HealEffect {
        +hpAmount: number
        +fpAmount: number
        +apply(actor: Combatant, target: Combatant) void
    }

    class SummonEffect {
        +apply(actor: Combatant, target: Combatant) void
    }

    ActionResult "1" *-- "0..*" Effect : effects
    Effect <|.. DamageEffect
    Effect <|.. HealEffect
    Effect <|.. SummonEffect
    CombatCommand <|.. WeaponAttackCommand
    CombatCommand <|.. RangedAttackCommand
    CombatCommand <|.. AshOfWarCommand
    CombatCommand <|.. CastSorceryCommand
    CombatCommand <|.. CastIncantationCommand
    CombatCommand <|.. BreathAttackCommand
    CombatCommand <|.. SummonSpiritCommand
    CombatCommand <|.. UseConsumableCommand
    CombatCommand ..> ActionResult : produces
```

</details>

---

### 9. Factory Method

**Intent:** define an interface for creating an object, letting the creator decide which concrete class to instantiate.

**In this project:** two real uses.

| Use | Creator / hook | Concrete creators | File |
|---|---|---|---|
| Creating beings by lineage and variant | `BeingFactory<T extends Being, V>` with `createBeing(variant)` | `BeastFactory`, `ConstructFactory`, `DivinityFactory`, `DragonFactory`, `EmissaryFactory`, `MortalFactory`, `SpiritFactory`, `UndeadFactory` | `factories/` |
| Creating the "defeated" state of a being | `Being.createFallenState(cause)` (a factory method inside a template) | overridden by `Skeleton` to produce a state that can be reanimated | `beings/Being.ts`, `beings/undead/Skeleton.ts` |

**Why it fits:** callers ask for `MortalVariant.HUMAN` or `DragonVariant.ANCIENT` and never touch constructors; and the base `Being` does not need to know that skeletons rise again.

> The catalog half of this diagram (`ItemFactory` + `*CatalogEntry`) is the *Simple Factory* described under [Supporting idioms](#supporting-idioms-not-gof).

<details open>
<summary><b>Factory Method — being factories and item catalog</b> — <code>DesingPatterns-SubDiagrams/09-factories-catalog.mmd</code></summary>

```mermaid
classDiagram
    direction TB

    note for ItemCatalogEntry "ItemKind acts as the discriminant for JSON deserialization: each of the 16 values maps 1-to-1 to a concrete catalog entry subclass"

    class BeingFactory~T extends Being, V~ {
        <<interface>>
        +createBeing(variant: V) T
    }

    class DivinityFactory {
        +createBeing(variant: DivinityVariant) Divinity
    }

    class MortalFactory {
        +createBeing(variant: MortalVariant) Mortal
    }

    class DragonFactory {
        +createBeing(variant: DragonVariant) Dragon
    }

    class UndeadFactory {
        +createBeing(variant: UndeadVariant) Undead
    }

    class ConstructFactory {
        +createBeing(variant: ConstructVariant) Construct
    }

    class BeastFactory {
        +createBeing(variant: BeastVariant) Beast
    }

    class SpiritFactory {
        +createBeing(variant: SpiritTemplate) Spirit
    }

    class EmissaryFactory {
        +createBeing(variant: EmissaryTemplate) Emissary
    }

    class ItemFactory {
        -catalog: Map~string, ItemCatalogEntry~
        +loadCatalog(entries: ItemCatalogEntry[]) void
        +createItem(id: string) Item
    }

    class ItemCatalogEntry {
        <<abstract>>
        +id: string
        +kind: ItemKind
        +name: string
        +description: string
        +maxStack: number
        +runeValue: number
    }

    class MeleeWeaponCatalogEntry {
        +category: MeleeWeaponCategory
        +basePhysicalDamage: number
        +reach: number
        +canTwoHand: boolean
        +twoHandedStrengthMultiplier: number
    }

    class RangedWeaponCatalogEntry {
        +category: RangedWeaponCategory
        +basePhysicalDamage: number
        +range: number
    }

    class CatalystCatalogEntry {
        +category: CatalystCategory
    }

    class ShieldCatalogEntry {
        +category: ShieldCategory
        +guardBoost: number
    }

    class ArmorCatalogEntry {
        +slot: ArmorSlot
        +poise: number
        +weight: number
        +damageNegation: ReadonlyMap~DamageType, number~
        +resistance: ReadonlyMap~string, number~
    }

    class TalismanCatalogEntry {
        +weight: number
    }

    class AmmunitionCatalogEntry {
        +category: AmmunitionCategory
        +baseDamage: number
    }

    class UpgradeMaterialCatalogEntry {
        +category: UpgradeCategory
        +tier: number
        +isFinal: boolean
        +trackKind?: TrackKind
    }

    class CraftingMaterialCatalogEntry {
        +materialKind: CraftingMaterialKind
        +rarityTier: number
    }

    class SpiritAshCatalogEntry {
    }

    class FlaskCatalogEntry {
        +flaskKind: FlaskKind
        +maxCharges: number
        +potencyMultiplier: number
        +baseHealAmount?: number
        +baseFpRestoreAmount?: number
    }

    class HandEquipmentCatalogEntry {
        <<abstract>>
        +baseUpgradeRuneCost: number
        +trackKind: TrackKind
    }

    class ExpendableCatalogEntry {
        +consumableKind: ExpendableKind
        +durationTurns?: number
        +scalingFactor?: number
        +projectileCount?: number
        +curesStatusNames?: string[]
    }

    class ReusableCatalogEntry {
        +consumableKind: ReusableKind
        +requiresResting: boolean
        +maxCharges?: number
        +containerTier?: string
        +areaRadius?: number
        +cooldownTurns?: number
    }

    class CrystalTearCatalogEntry {
    }

    class AshOfWarCatalogEntry {
        +grantsAffinity: string
    }

    class KeyItemCatalogEntry {
        +category: KeyItemCategory
        +runeYield: number
        +isRestored: boolean
    }

    class Item {
        <<abstract>>
        +readonly id: string
        +readonly kind: ItemKind
        +readonly name: string
        +readonly description: string
        +readonly maxStack: number
        +readonly runeValue: number
        +readonly requiresResting: boolean | undefined
    }

    BeingFactory <|.. DivinityFactory : <<bind>> T<-Divinity, V<-DivinityVariant
    BeingFactory <|.. MortalFactory : <<bind>> T<-Mortal, V<-MortalVariant
    BeingFactory <|.. DragonFactory : <<bind>> T<-Dragon, V<-DragonVariant
    BeingFactory <|.. UndeadFactory : <<bind>> T<-Undead, V<-UndeadVariant
    BeingFactory <|.. ConstructFactory : <<bind>> T<-Construct, V<-ConstructVariant
    BeingFactory <|.. SpiritFactory : <<bind>> T<-Spirit, V<-SpiritTemplate
    BeingFactory <|.. EmissaryFactory : <<bind>> T<-Emissary, V<-EmissaryTemplate
    BeingFactory <|.. BeastFactory : <<bind>> T<-Beast, V<-BeastVariant
    ItemCatalogEntry <|-- HandEquipmentCatalogEntry
    HandEquipmentCatalogEntry <|-- MeleeWeaponCatalogEntry
    HandEquipmentCatalogEntry <|-- RangedWeaponCatalogEntry
    HandEquipmentCatalogEntry <|-- CatalystCatalogEntry
    HandEquipmentCatalogEntry <|-- ShieldCatalogEntry
    ItemCatalogEntry <|-- ArmorCatalogEntry
    ItemCatalogEntry <|-- TalismanCatalogEntry
    ItemCatalogEntry <|-- AmmunitionCatalogEntry
    ItemCatalogEntry <|-- FlaskCatalogEntry
    ItemCatalogEntry <|-- ExpendableCatalogEntry
    ItemCatalogEntry <|-- ReusableCatalogEntry
    ItemCatalogEntry <|-- UpgradeMaterialCatalogEntry
    ItemCatalogEntry <|-- CraftingMaterialCatalogEntry
    ItemCatalogEntry <|-- CrystalTearCatalogEntry
    ItemCatalogEntry <|-- SpiritAshCatalogEntry
    ItemCatalogEntry <|-- AshOfWarCatalogEntry
    ItemCatalogEntry <|-- KeyItemCatalogEntry
    ItemFactory ..> ItemCatalogEntry : reads
    ItemFactory ..> Item : creates
```

</details>

---

### Supporting idioms (not GoF)

These are good practices used by the project. They are listed here so they are not mistaken for (or over-claimed as) GoF patterns.

| Idiom | Where | Purpose |
|---|---|---|
| **Simple Factory (catalog-driven)** | `items/catalog/ItemFactory.ts` + `*CatalogEntry.ts` | One `switch` over the 16 `ItemKind` values builds the concrete `Item` from a data record. This is a *Simple Factory*, not the GoF Factory Method. |
| **Registry** | `status/StatusEffectRegistry.ts` | Resolves the 8 `StatusEffect` instances by name. |
| **Value Objects (immutable)** | `DamagePacket`, `ResourceCost`, `ScalingProfile` | Small immutable data carriers with no identity. |
| **Dependency Injection** | `RandomGenerator` into `CompositeStrategy` | Makes randomness replaceable, so tests and simulations are reproducible. |
| **Polymorphic unlocks** | `Unlockable` ← `InfusionUnlock`, `RecipeUnlock`, `StockUnlock` | Great Runes and key items grant progression through one `unlockFor(bearer)` call. |

> The idioms above appear in diagrams 02 (`DamagePacket`, `ResourceCost`), 05 (`ScalingProfile`), 06 (`Unlockable`) and 09 (`ItemFactory`).

### Patterns deliberately not claimed

To avoid over-claiming, the following look similar to patterns but are **not** presented as such:

- **Abstract Factory** — the eight factories are independent; they do not create *families* of related products.
- **Prototype** — `Attributes.clone()` is a copy helper, and `SpiritTemplate`/`EmissaryTemplate` are data blueprints, not a prototype registry.
- **Memento** — `UpgradeRecord` is a history record of an upgrade, not a snapshot used to restore state.
- **Builder** — object construction uses `Props` interfaces and constructors, not a step-by-step builder.

---

## 📖 Domain Rules Modeled

### Beings (`beings/`)

| Lineage | Variants |
|---|---|
| **Mortal** | Human, DemiHuman, Giant, Misbegotten, Omen |
| **Divinity** | Demigod, OuterGod |
| **Dragon** | Dragon, Dragonkin, AncientDragon |
| **Beast** | Wildlife, DivineBeast |
| **Undead** | Skeleton (reanimates), DeathBird |
| **Construct** | Golem, Puppet, Albinauric |
| **Others** | Spirit (summons), Emissary (divine messenger) |

### Status effects (`status/`)

Eight afflictions, each with a buildup threshold, a duration and `onProc`/`onTick` hooks: **Hemorrhage, Frostbite, Poison, ScarletRot, DestinedDeath, Madness, Sleep, DeathBlight**. A target can be immune to certain effects through `canAffect`.

### Items (`items/`)

16 kinds (`ItemKind`): melee weapon, ranged weapon, catalyst, shield, armor, talisman, ammunition, flask, expendable consumable, reusable consumable, upgrade material, crafting material, crystal tear, spirit ash, ash of war and key item.

### Weapon forging and "Hewg's Secret" (`weapons/`)

- Two tracks: **Standard** (25 levels, infusable, stones in 2/4/6 increments) and **Somber** (10 levels, non-infusable, one stone per level).
- A weapon starts in `MortalForgedState`. When it is upgraded with a final stone or reaches its maximum level, it is promoted to `GodSlayingState`, which flags every `DamagePacket` as `godSlaying`.
- **Demigods are immune to mortal damage**: only `godSlaying` damage hurts them. The demo (Act II) shows a +0 weapon's damage being nullified and a +10 Somber weapon's damage going through.

### Attributes and modifiers

`effectiveAttributes` = base attributes → loadout modifiers → active modifiers (with turn-based duration). This keeps `baseAttributes` untouched and makes every layer auditable.

### World (`world/`)

`World` (Singleton) registers regions and the proclaimed **Age**. Each `Age` has a sovereign, a capital region, a patron Outer God (`patronGod`) and, optionally, a `Union` binding the sovereign to a consort. Proclaiming a new Age (`proclaimNewAge`) replaces the current one and, with it, the sovereign and the patron.

---

## 🎞️ Demo Script (`main.ts`)

The demo is a chronicle in acts; each act exercises a set of patterns:

| Act | Theme | What it validates |
|---|---|---|
| **Prologue** | Cosmic laws and the catalog | `StatusEffectRegistry` (8/8 effects) and `ItemFactory` (23 items across the 16 `ItemKind`s) |
| **Act I** | The Age of the Erdtree | `World` Singleton, `Age`, `Union`, `OuterGod`, `EmpyreanRole`, `Emissary`, and an **Observer** demonstration |
| **Act II** | Hewg's Secret | Mortal-damage immunity and a **+10 Somber** weapon against Demigods (**State**) |
| **Act III** | Lineages and the 8 status effects | Lineage variants, `Skeleton` reanimation, status procs and ticks |
| **Act IV** | The Haligtree — Malenia | Consumables, spells, a summoned ally and a phase transition (**Command**, **Strategy**, **Composite**) |
| **Act V** | The Pristine Throne — Radagon and the Elden Beast | Resting at a Site of Grace, `BloodAffinityDecorator` and `OuterGodAvatarDecorator` (**Decorator**) |
| **Epilogue** | The Age of the Stars | Closes the cycle on `World.instance` |

When you run `npm start`, the program asks whether to **pause after each act** so you can read the story. Answer `y` to advance with `Enter`, or `n` (default) to run straight through.

---

## 📂 Folder Structure

```text
.
├── src/
│   ├── beings/          # Beings, lineages, FormDecorator, Emissary, Spirit, Faction
│   │   ├── beast/  construct/  decorator/  divinity/  dragon/  mortal/  undead/
│   ├── combat/          # CombatCommand and concrete commands (Command pattern)
│   ├── core/            # Vitals, Inventory, Loadout, Wallet, StatusTracker, EffectMeter
│   ├── damage/          # DamagePacket (value object)
│   ├── effects/         # Effect, DamageEffect, HealEffect, SummonEffect
│   ├── enums/           # ItemKind, DamageType, Grade, AttributeName, variants…
│   ├── events/          # BeingEvent and concrete events (Observer)
│   ├── factories/       # BeingFactory<T,V> and per-lineage factories
│   ├── items/           # Item, consumables, equipment, materials, key items
│   │   ├── catalog/     # ItemFactory + one CatalogEntry per kind
│   │   ├── consumables/ equipment/ key/ materials/ unlocks/ upgrade/
│   ├── modifiers/       # Modifier (additive and multiplicative bonuses)
│   ├── observers/       # BeingObserver
│   ├── states/          # BeingState, NormalState, StaggeredState, FallenState
│   ├── status/          # StatusEffect, 8 effects, registry and application
│   ├── strategies/      # CombatStrategy, strategies, Composite, RNG
│   ├── weapons/         # Weapon, ForgeTrack, upgrade states, decorators
│   ├── world/           # World (Singleton), Age, Region, Union, MajorStructure
│   ├── main.ts          # Narrative demo (terminal)
│   ├── web.ts           # Bridge exposing the engine to the browser
│   └── index.ts         # Engine export barrel
├── DesingPatterns-SubDiagrams/ # 9 thematic UML sources, rendered SVGs, and Puppeteer config
├── scripts/
│   ├── cinema-server.mjs  # Simulator server (Node built-ins only)
│   ├── uml-builder.mjs    # Renders the UML and builds the viewer
│   └── setup.mjs          # TypeScript project bootstrap script
├── mainViewer.html      # Simulator web interface
├── UML-Diagram.mmd      # UML source (Mermaid)
├── UML-Diagram.svg      # Rendered UML
├── UML-viewer.html      # Viewer template with zoom and search
├── uml-standalone.html  # Ready-to-open viewer (SVG embedded)
├── mermaid.config.json  # Mermaid configuration (long text allowed)
├── puppeteer-config.json
├── tsconfig.json
└── package.json
```

---

## 🧠 Design Decisions

1. **Four distinct ways to "change something".** The UML makes the role of each explicit:
   - `Effect`: the instant result of an action;
   - `StatusEffect`: a persistent condition with a buildup meter;
   - `Modifier`: a numeric adjustment to attributes;
   - `FormDecorator`: a structural change of form and identity.
2. **`Combatant` interface as the combat contract.** Both `Being` and `FormDecorator` implement it, so the rest of the code cannot tell a plain being from a decorated one. The `core` member exposes the underlying `Being` when it is really needed (for example, to reach the inventory or loadout).
3. **Composition inside `Being`.** `Vitals`, `Wallet`, `Inventory`, `Loadout`, `StatusTracker` and `Attributes` are parts of the being (UML composition, lifetime tied to the owner). This keeps `Being` a coordinator rather than a dumping ground for logic.
4. **Determinism through injection.** Chance enters through `RandomGenerator`; with `SeededRandomGenerator`, the same seed reproduces the same fight.
5. **Data as catalog.** Items are described by `CatalogEntry` records and created by `ItemFactory`, with `ItemKind` as the discriminant. A new item of an existing kind needs no new subclass.
6. **Documentation next to the code.** Every public type has a TSDoc comment naming the pattern it applies, and the UML mirrors those names.

---

## 🩺 Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| `npm run uml` fails to render | `mmdc` (Puppeteer/Chromium) could not start | Use the generated `uml-standalone.html` or the SVGs in `DesingPatterns-SubDiagrams/images/`. On Linux/containers, check `puppeteer-config.json` (`--no-sandbox` flags). |
| UML viewer has no zoom | No internet (the library comes from a CDN) | Connect to the internet, or open an SVG in `DesingPatterns-SubDiagrams/images/` in a browser or image editor. |
| `npm run cinema` does not open the browser | Headless environment or `CI=true` | Use `npm run cinema -- --no-open` and open `http://127.0.0.1:4173/mainViewer.html`. |
| Port already in use | Another app on 4173 | `PORT=5173 npm run cinema`. |
| Simulator errors when importing `dist/web.js` | The project has not been compiled | `npm run build` (`npm run cinema` already does it). |
| `npm start` looks stuck | It is waiting for `Enter` between acts | Answer `n` to the initial question to run without pauses. |
| Type errors after updating dependencies | Different TypeScript / `@types/node` version | Run `npm install`, then `npm run typecheck`. |

---

## 👤 Credits

Final project for **Software Design Laboratory (ECOT12A)** and **Software Design**, taught by Professor **Enzo Seraphim**, exploring UML in TypeScript and design patterns.

- **Author:** Arthur Xavier
- **Program:** Computer Engineering, 4th semester
- **Courses:** Software Design Laboratory (ECOT12A) and Software Design
- **Professor:** Enzo Seraphim
- **Institution:** UNIFEI
- **Year:** 2026

> *Elden Ring* and all names, characters and elements of its universe belong to FromSoftware and Bandai Namco Entertainment. This is a non-commercial academic project that uses the game's universe only as a modeling domain.
