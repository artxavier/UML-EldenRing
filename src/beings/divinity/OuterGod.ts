import type { BeingEvent } from "../../events/BeingEvent.js";
import { DamagedEvent } from "../../events/DamagedEvent.js";
import { FallenEvent } from "../../events/FallenEvent.js";
import type { BeingObserver } from "../../observers/BeingObserver.js";
import type { StatusEffect } from "../../status/StatusEffect.js";
import type { Being } from "../Being.js";
import type { Beast } from "../beast/Beast.js";
import type { BeingProps } from "../Being.js";
import type { Combatant } from "../Combatant.js";
import { EmpyreanRole } from "../EmpyreanRole.js";
import { Divinity } from "./Divinity.js";

/** Cosmic deity observing Empyreans and governing specific status afflictions from beyond. */
export class OuterGod extends Divinity implements BeingObserver {
  governedStatus?: StatusEffect | undefined;
  public readonly observedEmpyreans: Being[] = [];

  constructor(
    props: BeingProps & {
      domain?: string;
      governedStatus?: StatusEffect;
    } = {},
  ) {
    super(props);
    this.governedStatus = props.governedStatus;
  }

  /** Alias for the status effect governed by this cosmic deity. */
  get governedEffect(): StatusEffect | undefined {
    return this.governedStatus;
  }

  /** Returns the first Empyrean currently observed as a vessel. */
  get vessel(): Being | undefined {
    return this.observedEmpyreans[0];
  }

  /** Returns a descriptive label for this deity's cosmic influence. */
  get cosmicInfluence(): string {
    return this.domain;
  }

  /** Configures and returns the Beast appointed as the Empyrean's guardian shadow. */
  chooseShadow(shadow: Beast): Beast {
    if (this.faction) {
      shadow.faction = this.faction;
    }
    return shadow;
  }

  /** Binds a shadow Beast, assigns an EmpyreanRole to the candidate, and attaches as an observer. */
  chooseEmpyrean(candidate: Being, shadow: Beast): void {
    const boundShadow = this.chooseShadow(shadow);
    candidate.empyreanRole = new EmpyreanRole(boundShadow, this);
    candidate.attach(this);

    if (!this.observedEmpyreans.includes(candidate)) {
      this.observedEmpyreans.push(candidate);
    }
  }

  /** Reacts to critical events emitted by an observed Empyrean. */
  update(subject: Combatant, event: BeingEvent): void {
    const empyrean = subject.core;

    if (event instanceof FallenEvent) {
      this.manifestInfluence(empyrean);
      return;
    }

    if (
      event instanceof DamagedEvent &&
      empyrean.vitals.currentHp <= empyrean.vitals.maxHp * 0.5
    ) {
      this.manifestInfluence(empyrean);
    }
  }
}
