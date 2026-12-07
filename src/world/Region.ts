import type { Demigod } from "../beings/divinity/Demigod.js";
import type { MajorStructure } from "./MajorStructure.js";

/** Represents a geographical territory featuring a danger tier, major structure, and shardbearer. */
export class Region {
  constructor(
    public readonly name: string,
    public biome: string,
    public readonly dangerTier: number,
    public readonly majorStructure: MajorStructure,
    public shardbearer: Demigod | undefined = undefined,
    public isSealedByThorns = false,
  ) {}
  /** Alias for the region's primary landmark or dungeon. */
  get mainStructure(): MajorStructure {
    return this.majorStructure;
  }
}
