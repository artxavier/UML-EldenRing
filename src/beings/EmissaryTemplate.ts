import type { OuterGod } from "./divinity/OuterGod.js";

/** Blueprint specifying vessel form, patron Outer God, and divine directive for an Emissary instance. */
export class EmissaryTemplate {
  constructor(
    public readonly id: string,
    public readonly vesselForm: string,
    public readonly divineDirective: string,
    public readonly serves: OuterGod,
  ) {}
}
