import { Being, type BeingProps } from "../Being.js";
/** Abstract base class for mortal lineages inhabiting the Lands Between. */
export abstract class Mortal extends Being {
  origin: string;
  constructor(props: BeingProps & { origin?: string } = {}) {
    super(props);
    this.origin = props.origin ?? "";
  }
}
