import type { Construct } from "../beings/construct/Construct.js";
import type { BeingFactory } from "./BeingFactory.js";
import { Albinauric } from "../beings/construct/Albinauric.js";
import { Golem } from "../beings/construct/Golem.js";
import { Puppet } from "../beings/construct/Puppet.js";
import { ConstructVariant } from "../enums/ConstructVariant.js";

/** Creates configured Albinauric, Golem, and Puppet instances. */
export class ConstructFactory
  implements BeingFactory<Construct, ConstructVariant>
{
  constructor() {}
  createBeing(variant: ConstructVariant): Construct {
    switch (variant) {
      case ConstructVariant.ALBINAURIC:
        return new Albinauric();
      case ConstructVariant.GOLEM:
        return new Golem();
      case ConstructVariant.PUPPET:
        return new Puppet();
    }
  }
}
