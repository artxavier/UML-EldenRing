import type { Being } from "../Being.js";
import type { Region } from "../../world/Region.js";
import type { BeingProps } from "../Being.js";
import { Divinity } from "./Divinity.js";

/** Shardbearing descendant of divine lineage ruling a region within the Lands Between. */
export class Demigod extends Divinity {
  allegiance: string;
  lineageType: string;
  constructor(
    props: BeingProps & {
      domain?: string;
      descendsFrom?: Being[];
      shardbearingRegion?: Region;
      allegiance?: string;
      lineageType?: string;
    } = {},
  ) {
    super(props);
    this.descendsFrom = props.descendsFrom ?? [];
    this.shardbearingRegion = props.shardbearingRegion;
    this.allegiance = props.allegiance ?? "";
    this.lineageType = props.lineageType ?? "";
  }
  /** Divine progenitors from whom this demigod inherits lineage and Great Runes. */
  public readonly descendsFrom: readonly Being[];
  public readonly shardbearingRegion: Region | undefined;
}
