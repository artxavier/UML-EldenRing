import { Inventory } from "../core/Inventory.js";
import { Loadout } from "../core/Loadout.js";
import { StatusTracker } from "../core/StatusTracker.js";
import { Vitals } from "../core/Vitals.js";
import { Wallet } from "../core/Wallet.js";
import type { DamagePacket } from "../damage/DamagePacket.js";
import type { BeingEvent } from "../events/BeingEvent.js";
import { DamagedEvent } from "../events/DamagedEvent.js";
import { FallenEvent } from "../events/FallenEvent.js";
import { PoiseBrokenEvent } from "../events/PoiseBrokenEvent.js";
import { StateChangedEvent } from "../events/StateChangedEvent.js";
import type { Modifier } from "../modifiers/Modifier.js";
import type { BeingObserver } from "../observers/BeingObserver.js";
import type { BeingState } from "../states/BeingState.js";
import { FallenState } from "../states/FallenState.js";
import { NormalState } from "../states/NormalState.js";
import { StaggeredState } from "../states/StaggeredState.js";
import type { CombatStrategy } from "../strategies/CombatStrategy.js";
import { Attributes } from "./Attributes.js";
import type { Combatant } from "./Combatant.js";
import type { EmpyreanRole } from "./EmpyreanRole.js";
import type { Faction } from "./Faction.js";

/** Configuration props for constructing a Being and its core components. */
export interface BeingProps {
  name?: string;
  baseAttributes?: Attributes;
  vitals?: Vitals;
  loadout?: Loadout;
  inventory?: Inventory;
  wallet?: Wallet;
  faction?: Faction;
  combatStrategy?: CombatStrategy;
}

/** Abstract root entity executing the turn Template Method and coordinating vitals, loadout, states, and observers. */
export abstract class Being implements Combatant {
  name: string;
  public readonly baseAttributes: Attributes;
  public readonly vitals: Vitals;
  public readonly loadout: Loadout;
  public readonly inventory: Inventory;
  public readonly wallet: Wallet;
  public readonly statuses: StatusTracker = new StatusTracker();
  public readonly unlockedRecipes: string[] = [];
  public readonly unlockedInfusions: string[] = [];
  public readonly unlockedStock: string[] = [];
  public activeModifiers: Modifier[] = [];
  private stateValue: BeingState;
  public get state(): BeingState {
    return this.stateValue;
  }
  faction?: Faction | undefined;
  empyreanRole?: EmpyreanRole | undefined;
  combatStrategy: CombatStrategy | undefined;
  protected readonly observers: BeingObserver[] = [];

  constructor(props: BeingProps = {}) {
    this.name = props.name ?? "";
    this.baseAttributes = props.baseAttributes ?? new Attributes();
    this.vitals = props.vitals ?? new Vitals();
    this.loadout = props.loadout ?? new Loadout();
    this.inventory = props.inventory ?? new Inventory();
    this.wallet = props.wallet ?? new Wallet();
    this.faction = props.faction;
    this.combatStrategy = props.combatStrategy;
    this.stateValue = new NormalState();
  }

  get core(): Being {
    return this;
  }

  /** Human-readable description derived from the being's name. */
  get description(): string {
    return this.name;
  }

  /** Rune yield dropped on defeat. */
  get runeDrop(): number {
    return 0;
  }

  get attributes(): Attributes {
    return this.baseAttributes;
  }

  /** Computes final Attributes by layering loadout and active modifiers over baseAttributes. */
  get effectiveAttributes(): Attributes {
    let effective = this.baseAttributes.clone();

    for (const mod of this.loadout.modifiers) {
      effective = mod.modify(effective);
    }

    for (const mod of this.activeModifiers) {
      effective = mod.modify(effective);
    }

    return effective;
  }

  attach(observer: BeingObserver): void {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  }

  detach(observer: BeingObserver): void {
    const index = this.observers.indexOf(observer);
    if (index !== -1) {
      this.observers.splice(index, 1);
    }
  }

  notifyObservers(event: BeingEvent): void {
    for (const observer of [...this.observers]) {
      observer.update(this, event);
    }
  }

  changeState(state: BeingState): void {
    const previous = this.state;
    this.stateValue = state;
    this.notifyObservers(new StateChangedEvent(Date.now(), previous, state));
  }

  /** Factory hook allowing subclasses (such as Skeleton) to customize post-defeat behavior. */
  public createFallenState(cause: string): FallenState {
    return new FallenState(0, cause);
  }

  /** Applies damage and status buildup, emitting events and transitioning to Staggered or Fallen states. */
  receiveDamage(packet: DamagePacket): void {
    if (this.state instanceof FallenState) {
      return;
    }

    const wasPoiseBroken = this.vitals.isPoiseBroken();
    this.vitals.receive(packet);
    this.notifyObservers(new DamagedEvent(Date.now(), packet));

    for (const application of packet.statusApplications) {
      this.statuses.applyBuildup(application, this);
    }
    if (this.state instanceof FallenState) {
      return;
    }

    if (this.vitals.currentHp <= 0) {
      const cause = "Slain in combat";
      this.changeState(this.createFallenState(cause));
      this.notifyObservers(new FallenEvent(Date.now(), cause));
      return;
    }

    if (
      !wasPoiseBroken &&
      this.vitals.isPoiseBroken() &&
      !(this.state instanceof StaggeredState)
    ) {
      this.notifyObservers(new PoiseBrokenEvent(Date.now()));
      this.changeState(new StaggeredState(1));
    }
  }

  /** Template Method running prepare(), performAction(target), and recover() in order. */
  executeTurn(target: Combatant): void {
    this.prepare();
    this.performAction(target);
    this.recover();
  }

  prepare(): void {
    this.statuses.tick(this);

    for (let index = this.activeModifiers.length - 1; index >= 0; index--) {
      const mod = this.activeModifiers[index];
      if (mod === undefined) {
        continue;
      }
      if (mod.remainingTurns !== undefined) {
        mod.remainingTurns -= 1;
        if (mod.remainingTurns <= 0) {
          this.activeModifiers.splice(index, 1);
        }
      }
    }

    const nextState = this.state.handlePhase(this);
    if (nextState !== this.state) {
      this.changeState(nextState);
    }
  }

  performAction(target: Combatant): void {
    if (!this.state.canAct() || !this.combatStrategy) {
      return;
    }

    const command = this.combatStrategy.selectAction(this, target);
    const result = command.execute(this, target);

    for (const effect of result.effects) {
      effect.apply(this, target);
    }
  }

  recover(): void {
    if (!(this.state instanceof FallenState)) {
      this.vitals.recover();
    }
  }
}
