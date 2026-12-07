import { Being, type BeingProps } from "../Being.js";
/** Abstract wild or sacred creature inhabiting the world. */
export abstract class Beast extends Being {
  isCorrupted: boolean;
  constructor(props: BeingProps & { isCorrupted?: boolean } = {}) {
    super(props);
    this.isCorrupted = props.isCorrupted ?? false;
  }
}
