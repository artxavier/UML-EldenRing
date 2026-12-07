import type { Being } from "../Being.js";
import type { BeingProps } from "../Being.js";
import { Being as BaseBeing } from "../Being.js";
/** Abstract artificially created entity powered by glintstone, starlight, or arcane craft. */
export abstract class Construct extends BaseBeing {
  public readonly createdBy: Being | undefined;
  powerSource: string;
  constructor(
    props: BeingProps & { createdBy?: Being; powerSource?: string } = {},
  ) {
    super(props);
    this.createdBy = props.createdBy;
    this.powerSource = props.powerSource ?? "";
  }
}
