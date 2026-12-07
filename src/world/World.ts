import type { Age } from "./Age.js";
import type { Region } from "./Region.js";

/** Singleton root representing the Lands Between, tracking regions and the currently proclaimed Age. */
export class World {
  public static readonly instance: World = new World();
  private readonly regionEntries: Region[];
  public readonly regions: readonly Region[];

  private constructor(
    public currentAge: Age | undefined = undefined,
    regions: readonly Region[] = [],
  ) {
    this.regionEntries = [...regions];
    this.regions = this.regionEntries;
  }

  /** Adds a region to the world unless that exact region is already registered. */
  registerRegion(region: Region): void {
    if (!this.regionEntries.includes(region)) {
      this.regionEntries.push(region);
    }
  }

  /** Replaces currentAge with the newly ushered cosmic order. */
  proclaimNewAge(age: Age): void {
    this.currentAge = age;
  }
}
