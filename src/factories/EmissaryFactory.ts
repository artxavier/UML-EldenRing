import type { EmissaryTemplate } from "../beings/EmissaryTemplate.js";
import type { BeingFactory } from "./BeingFactory.js";
import { Emissary } from "../beings/Emissary.js";

/** Creates divine Emissary observers from EmissaryTemplate definitions. */
export class EmissaryFactory
  implements BeingFactory<Emissary, EmissaryTemplate>
{
  constructor() {}
  createBeing(variant: EmissaryTemplate): Emissary {
    return new Emissary(variant, { name: variant.vesselForm });
  }
}
