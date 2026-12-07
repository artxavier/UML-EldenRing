import type { BeingProps } from "../Being.js";
import { Mortal } from "./Mortal.js";
/** Crucible-touched mortal bearing bestial aspects. */
export class Misbegotten extends Mortal {
  constructor(
    props: BeingProps & {
      origin?: string;
      crucibleAspect?: string;
      isEnslaved?: boolean;
    } = {},
  ) {
    super(props);
    this.crucibleAspect = props.crucibleAspect ?? "";
    this.isEnslaved = props.isEnslaved ?? false;
  }
  crucibleAspect: string;
  isEnslaved: boolean;
}
