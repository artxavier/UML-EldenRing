import type { BeingProps } from "../Being.js";
import { Mortal } from "./Mortal.js";
/** Horn-bearing cursed mortal capable of channeling Omen Bairn powers. */
export class Omen extends Mortal {
  constructor(
    props: BeingProps & {
      origin?: string;
      hornCount?: number;
      hasOmenBairn?: boolean;
    } = {},
  ) {
    super(props);
    this.hornCount = props.hornCount ?? 0;
    this.hasOmenBairn = props.hasOmenBairn ?? false;
  }
  hornCount: number;
  hasOmenBairn: boolean;
}
