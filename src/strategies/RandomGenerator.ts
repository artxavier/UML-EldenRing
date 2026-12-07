/** Abstraction for pseudo-random number generation enabling deterministic combat simulations. */
export interface RandomGenerator {
  next(): number;
}
