import type { BeingProps } from "../Being.js";
import { Mortal } from "./Mortal.js";
/** Colossal mortal lineage bearing the Flame of Ruin curse. */
export class Giant extends Mortal {
  constructor(
    props: BeingProps & {
      origin?: string;
      flameCurse?: boolean;
      fellGodVessel?: boolean;
    } = {},
  ) {
    super(props);
    this.flameCurse = props.flameCurse ?? false;
    this.fellGodVessel = props.fellGodVessel ?? false;
  }
  flameCurse: boolean;
  fellGodVessel: boolean;
}
