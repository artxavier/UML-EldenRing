/** Immutable value object representing the stamina and FP cost of an action. */
export class ResourceCost {
  constructor(
    public readonly stamina = 0,
    public readonly fp = 0,
  ) {}
}
