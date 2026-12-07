import { DamagePacket } from "../../damage/DamagePacket.js";
import { DamageType } from "../../enums/DamageType.js";
import type { Being } from "../Being.js";
import type { BeingProps } from "../Being.js";
import { Dragon } from "./Dragon.js";

/** Gravel-scaled primeval dragon wielding red or golden lightning breath attacks. */
export class AncientDragon extends Dragon {
  scaleType: string = "Gravel Stone";
  lightningColor: string = "Red Lightning";

  constructor(
    props: BeingProps & {
      element?: DamageType;
      scaleType?: string;
      lightningColor?: string;
    } = {},
  ) {
    super(props);
    this.element = props.element ?? DamageType.LIGHTNING;
    this.scaleType = props.scaleType ?? "Gravel Stone";
    this.lightningColor = props.lightningColor ?? "Red Lightning";
  }

  /** Unleashes a primeval lightning breath attack aligned with this dragon's element. */
  unleashBreath(target: Being): void {
    const damage = Math.max(
      1,
      Math.floor(40 + this.effectiveAttributes.faith * 1.5),
    );
    const packet = new DamagePacket(
      new Map([[this.element ?? DamageType.LIGHTNING, damage]]),
      [],
      25,
    );
    target.receiveDamage(packet);
  }
}
