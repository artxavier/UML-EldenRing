import type { DamagePacket } from "../../damage/DamagePacket.js";
import { AttributeName } from "../../enums/AttributeName.js";
import { Modifier } from "../../modifiers/Modifier.js";
import { Being, type BeingProps } from "../Being.js";

/** Abstract divine entity immune to non-godSlaying damage and capable of manifesting domain influence. */
export abstract class Divinity extends Being {
  domain: string = "";

  constructor(props: BeingProps & { domain?: string } = {}) {
    super(props);
    this.domain = props.domain ?? "";
  }

  /** Applies a domain-aligned attribute modifier onto the target being. */
  manifestInfluence(target: Being): void {
    const label = this.domain || `${this.name || "Divine"} Influence`;
    const influence = new Modifier(
      label,
      new Map([[AttributeName.FAITH, 3]]),
      new Map(),
      3,
    );
    target.activeModifiers.push(influence);
  }

  /** Nullifies incoming damage unless packet.godSlaying is true. */
  override receiveDamage(packet: DamagePacket): void {
    if (!packet.godSlaying) {
      return;
    }
    super.receiveDamage(packet);
  }
}
