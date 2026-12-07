import type { Combatant } from "../Combatant.js";
import type { Being } from "../Being.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import { FormDecorator } from "../FormDecorator.js";

/** FormDecorator channeling an Outer God's presence to emanate status buildup on every action. */
export class OuterGodAvatarDecorator extends FormDecorator {
  constructor(
    wrapped: Combatant,
    core: Being,
    /** StatusApplication passively inflicted on the target whenever performAction runs. */
    public readonly emanates: StatusApplication,
  ) {
    super(wrapped, core);
  }
  override performAction(target: Combatant): void {
    this.wrapped.performAction(target);
    target.core.statuses.applyBuildup(this.emanates, target.core);
  }
}
