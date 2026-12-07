import type { BeingProps } from "../Being.js";
import { Mortal } from "./Mortal.js";
/** Mortal human entity capable of Tarnished grace sight and susceptible to Madness and Death Blight. */
export class Human extends Mortal {
  constructor(
    props: BeingProps & {
      isTarnished?: boolean;
      graceSight?: boolean;
      origin?: string;
    } = {},
  ) {
    super(props);
    this.isTarnished = props.isTarnished ?? false;
    this.graceSight = props.graceSight ?? false;
  }
  isTarnished: boolean;
  graceSight: boolean;
}
