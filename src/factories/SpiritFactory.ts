import type { SpiritTemplate } from "../beings/SpiritTemplate.js";
import type { BeingFactory } from "./BeingFactory.js";
import { Spirit } from "../beings/Spirit.js";
import { Vitals } from "../core/Vitals.js";

/** Materializes Spirit combatants from SpiritTemplate definitions. */
export class SpiritFactory implements BeingFactory<Spirit, SpiritTemplate> {
  constructor() {}
  createBeing(variant: SpiritTemplate): Spirit {
    return new Spirit({
      name: variant.name,
      baseAttributes: variant.baseAttributes,
      vitals: new Vitals(
        variant.maxHp,
        variant.maxHp,
        100,
        100,
        100,
        100,
        100,
        100,
      ),
    });
  }
}
