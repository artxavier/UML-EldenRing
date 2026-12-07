import type { BeingProps } from "../Being.js";
import { Mortal } from "./Mortal.js";
/** Pack-oriented mortal creature prone to nocturnal frenzy. */
export class DemiHuman extends Mortal {
  constructor(
    props: BeingProps & {
      origin?: string;
      packRole?: string;
      nocturnalFrenzy?: boolean;
    } = {},
  ) {
    super(props);
    this.packRole = props.packRole ?? "";
    this.nocturnalFrenzy = props.nocturnalFrenzy ?? false;
  }
  packRole: string;
  nocturnalFrenzy: boolean;
}
