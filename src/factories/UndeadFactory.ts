import type { Undead } from "../beings/undead/Undead.js";
import type { BeingFactory } from "./BeingFactory.js";
import { Skeleton } from "../beings/undead/Skeleton.js";
import { DeathBird } from "../beings/undead/DeathBird.js";
import { UndeadVariant } from "../enums/UndeadVariant.js";

/** Creates configured Skeleton and DeathBird instances. */
export class UndeadFactory implements BeingFactory<Undead, UndeadVariant> {
  constructor() {}
  createBeing(variant: UndeadVariant): Undead {
    return variant === UndeadVariant.SKELETON
      ? new Skeleton()
      : new DeathBird();
  }
}
