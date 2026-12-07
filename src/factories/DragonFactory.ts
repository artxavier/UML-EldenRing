import type { Dragon } from "../beings/dragon/Dragon.js";
import type { BeingFactory } from "./BeingFactory.js";
import { AncientDragon } from "../beings/dragon/AncientDragon.js";
import { Dragonkin } from "../beings/dragon/Dragonkin.js";
import { DragonVariant } from "../enums/DragonVariant.js";

/** Creates configured AncientDragon and Dragonkin instances. */
export class DragonFactory implements BeingFactory<Dragon, DragonVariant> {
  constructor() {}
  createBeing(variant: DragonVariant): Dragon {
    return variant === DragonVariant.ANCIENT_DRAGON
      ? new AncientDragon()
      : new Dragonkin();
  }
}
