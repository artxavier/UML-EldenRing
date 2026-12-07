import type { BeingProps } from "../Being.js";
import type { Being } from "../Being.js";
import { Construct } from "./Construct.js";
/** Artificial lifeform created through arcane means across distinct generations. */
export class Albinauric extends Construct {
  generation: number;
  constructor(
    props: BeingProps & {
      createdBy?: Being;
      powerSource?: string;
      generation?: number;
    } = {},
  ) {
    super(props);
    this.generation = props.generation ?? 1;
  }
}
