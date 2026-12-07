import type { BeingProps } from "../Being.js";
import type { Being } from "../Being.js";
import { Construct } from "./Construct.js";
/** Massive stone or magical construct featuring a vulnerable weak spot. */
export class Golem extends Construct {
  material: string;
  weakSpot: string;
  constructor(
    props: BeingProps & {
      createdBy?: Being;
      powerSource?: string;
      material?: string;
      weakSpot?: string;
    } = {},
  ) {
    super(props);
    this.material = props.material ?? "";
    this.weakSpot = props.weakSpot ?? "";
  }
}
