import type { Being, BeingProps } from "./Being.js";
import { Being as BaseBeing } from "./Being.js";
/** Spectral entity materialized from a SpiritAsh template to assist its summoner in combat. */
export class Spirit extends BaseBeing {
  public readonly remnantOf: Being | undefined;
  constructor(props: BeingProps & { remnantOf?: Being } = {}) {
    super(props);
    this.remnantOf = props.remnantOf;
  }
}
