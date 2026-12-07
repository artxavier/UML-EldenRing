import type { BeingProps } from "../Being.js";
import type { DamageType } from "../../enums/DamageType.js";
import { Beast } from "./Beast.js";
/** Crucible-touched sacred beast channeling tempest elements. */
export class DivineBeast extends Beast {
  isCrucibleTouched: boolean;
  tempestElement: DamageType;
  constructor(
    props: BeingProps & {
      isCorrupted?: boolean;
      isCrucibleTouched?: boolean;
      tempestElement?: DamageType;
    } = {},
  ) {
    super(props);
    this.isCrucibleTouched = props.isCrucibleTouched ?? false;
    this.tempestElement = props.tempestElement ?? 0;
  }
}
