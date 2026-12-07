import type { BeingEvent } from "../events/BeingEvent.js";
import { DamagedEvent } from "../events/DamagedEvent.js";
import { FallenEvent } from "../events/FallenEvent.js";
import { PoiseBrokenEvent } from "../events/PoiseBrokenEvent.js";
import { StateChangedEvent } from "../events/StateChangedEvent.js";
import type { BeingObserver } from "../observers/BeingObserver.js";
import { Being, type BeingProps } from "./Being.js";
import type { Combatant } from "./Combatant.js";
import type { OuterGod } from "./divinity/OuterGod.js";
import type { EmissaryTemplate } from "./EmissaryTemplate.js";

/** Divine messenger observing combatant events and translating its patron OuterGod's directive into the world. */
export class Emissary extends Being implements BeingObserver {
  public readonly template: EmissaryTemplate;
  public readonly serves: OuterGod;
  public readonly transmissions: string[] = [];

  constructor(template: EmissaryTemplate, props: BeingProps = {}) {
    super(props);
    this.template = template;
    this.serves = template.serves;
  }

  /** Translates observed combatant events into a divine proclamation from the patron OuterGod. */
  update(subject: Combatant, event: BeingEvent): void {
    this.transmissions.push(this.translateEvent(subject, event));
  }

  private translateEvent(subject: Combatant, event: BeingEvent): string {
    const godName = this.serves.name || "The Outer God";
    const prefix = `[${this.template.vesselForm} of ${godName}]`;

    if (event instanceof FallenEvent) {
      return `${prefix} ${subject.name} has fallen (${event.cause}). Directive: "${this.template.divineDirective}"`;
    }

    if (event instanceof DamagedEvent) {
      return `${prefix} ${subject.name} suffered ${event.packet.totalDamage} damage. Directive: "${this.template.divineDirective}"`;
    }

    if (event instanceof PoiseBrokenEvent) {
      return `${prefix} ${subject.name}'s stance was broken. Directive: "${this.template.divineDirective}"`;
    }

    if (event instanceof StateChangedEvent) {
      return `${prefix} ${subject.name} transitioned to ${event.to.constructor.name}. Directive: "${this.template.divineDirective}"`;
    }

    return `${prefix} ${subject.name} triggered ${event.constructor.name}. Directive: "${this.template.divineDirective}"`;
  }
}
