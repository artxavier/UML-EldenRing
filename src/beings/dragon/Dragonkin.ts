import { DamagePacket } from "../../damage/DamagePacket.js";
import { DamageType } from "../../enums/DamageType.js";
import { StatusApplication } from "../../status/StatusApplication.js";
import type { StatusEffect } from "../../status/StatusEffect.js";
import type { Being } from "../Being.js";
import type { BeingProps } from "../Being.js";
import { Dragon } from "./Dragon.js";

/** Subterranean artificial dragon wielding ice lightning breath attacks. */
export class Dragonkin extends Dragon {
  iceLightningAffinity: number = 1;
  hasWings: boolean = false;
  frostbiteEffect?: StatusEffect | undefined;

  constructor(
    props: BeingProps & {
      element?: DamageType;
      hasWings?: boolean;
      iceLightningAffinity?: number;
      frostbiteEffect?: StatusEffect;
    } = {},
  ) {
    super(props);
    this.element = props.element ?? DamageType.LIGHTNING;
    this.hasWings = props.hasWings ?? false;
    this.iceLightningAffinity = props.iceLightningAffinity ?? 1;
    this.frostbiteEffect = props.frostbiteEffect;
  }

  /** Unleashes an ice lightning breath attack combining lightning damage and frostbite buildup. */
  unleashBreath(target: Being): void {
    const damage = Math.max(
      1,
      Math.floor(
        (25 + this.effectiveAttributes.strength * 1.2) *
          this.iceLightningAffinity,
      ),
    );
    const applications = this.frostbiteEffect
      ? [
          new StatusApplication(
            this.frostbiteEffect,
            Math.floor(60 * this.iceLightningAffinity),
          ),
        ]
      : [];

    const packet = new DamagePacket(
      new Map([[this.element ?? DamageType.LIGHTNING, damage]]),
      applications,
      20,
    );
    target.receiveDamage(packet);
  }
}
