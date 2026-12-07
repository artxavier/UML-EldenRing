import type { Beast } from "./beast/Beast.js";
import type { OuterGod } from "./divinity/OuterGod.js";

/** Links an Empyrean candidate to their appointed Beast shadow and patron OuterGod. */
export class EmpyreanRole {
  constructor(
    public readonly shadow: Beast,
    public readonly patron: OuterGod,
  ) {}
  /** Alias for the Outer God that appointed this Empyrean's shadow. */
  get chosenBy(): OuterGod {
    return this.patron;
  }
}
