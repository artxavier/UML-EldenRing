import type { Region } from "./Region.js";

/** Represents a landmark or legacy dungeon anchoring a Region. */
export class MajorStructure {
  constructor(
    public readonly name: string,
    public structureType: string,
    public isLegacyDungeon: boolean = false,
    public readonly region: Region | undefined = undefined,
  ) {}
}
