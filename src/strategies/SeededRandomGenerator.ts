import type { RandomGenerator } from "./RandomGenerator.js";
/** Deterministic Linear Congruential Generator (LCG) producing reproducible values in [0, 1). */
export class SeededRandomGenerator implements RandomGenerator {
  seed: number;
  constructor(seed: number) {
    this.seed = seed;
  }
  /** Advances the internal LCG seed and returns a deterministic float in [0, 1). */
  next(): number {
    this.seed = (Math.imul(1664525, this.seed) + 1013904223) >>> 0;
    return this.seed / 0x100000000;
  }
}
