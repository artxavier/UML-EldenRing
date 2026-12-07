import { Being, type BeingProps } from "../Being.js";
/** Abstract death-touched entity bound to Ghostflame or Destined Death. */
export abstract class Undead extends Being {
  deathAffinity: number;
  constructor(props: BeingProps & { deathAffinity?: number } = {}) {
    super(props);
    this.deathAffinity = props.deathAffinity ?? 0;
  }
}
