import type { Beast } from "../beings/beast/Beast.js";
import type { BeingFactory } from "./BeingFactory.js";
import { Wildlife } from "../beings/beast/Wildlife.js";
import { DivineBeast } from "../beings/beast/DivineBeast.js";
import { BeastVariant } from "../enums/BeastVariant.js";

/** Creates configured Wildlife and DivineBeast instances. */
export class BeastFactory implements BeingFactory<Beast, BeastVariant> {
  constructor() {}
  createBeing(variant: BeastVariant): Beast {
    return variant === BeastVariant.WILDLIFE
      ? new Wildlife()
      : new DivineBeast();
  }
}
