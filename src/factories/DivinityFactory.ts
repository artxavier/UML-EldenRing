import type { Divinity } from "../beings/divinity/Divinity.js";
import type { BeingFactory } from "./BeingFactory.js";
import { OuterGod } from "../beings/divinity/OuterGod.js";
import { Demigod } from "../beings/divinity/Demigod.js";
import { DivinityVariant } from "../enums/DivinityVariant.js";

/** Creates configured OuterGod and Demigod instances. */
export class DivinityFactory
  implements BeingFactory<Divinity, DivinityVariant>
{
  constructor() {}
  createBeing(variant: DivinityVariant): Divinity {
    return variant === DivinityVariant.OUTER_GOD
      ? new OuterGod()
      : new Demigod();
  }
}
