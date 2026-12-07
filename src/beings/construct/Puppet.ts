import type { BeingProps } from "../Being.js";
import type { Being } from "../Being.js";
import { Construct } from "./Construct.js";
/** Spirit-bound body controlled via starlight draughts. */
export class Puppet extends Construct {
  soulIntact: boolean;
  starlightPotency: number;
  constructor(
    props: BeingProps & {
      createdBy?: Being;
      powerSource?: string;
      soulIntact?: boolean;
      starlightPotency?: number;
    } = {},
  ) {
    super(props);
    this.soulIntact = props.soulIntact ?? true;
    this.starlightPotency = props.starlightPotency ?? 1;
  }
}
