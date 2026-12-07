import type { Mortal } from "../beings/mortal/Mortal.js";
import type { BeingFactory } from "./BeingFactory.js";
import { Human } from "../beings/mortal/Human.js";
import { Giant } from "../beings/mortal/Giant.js";
import { DemiHuman } from "../beings/mortal/DemiHuman.js";
import { Omen } from "../beings/mortal/Omen.js";
import { Misbegotten } from "../beings/mortal/Misbegotten.js";
import { MortalVariant } from "../enums/MortalVariant.js";

/** Creates configured Human, Giant, DemiHuman, Omen, and Misbegotten instances. */
export class MortalFactory implements BeingFactory<Mortal, MortalVariant> {
  constructor() {}
  createBeing(variant: MortalVariant): Mortal {
    switch (variant) {
      case MortalVariant.HUMAN:
        return new Human();
      case MortalVariant.GIANT:
        return new Giant();
      case MortalVariant.DEMI_HUMAN:
        return new DemiHuman();
      case MortalVariant.OMEN:
        return new Omen();
      case MortalVariant.MISBEGOTTEN:
        return new Misbegotten();
    }
  }
}
