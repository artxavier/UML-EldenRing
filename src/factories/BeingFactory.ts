import type { Being } from "../beings/Being.js";

/** Generic Factory Method interface for instantiating configured Being variants or templates. */
export interface BeingFactory<T extends Being, V> {
  createBeing(variant: V): T;
}
