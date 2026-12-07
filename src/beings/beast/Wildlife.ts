import type { BeingProps } from "../Being.js";
import { Beast } from "./Beast.js";
/** Non-corrupted natural fauna native to specific regional habitats. */
export class Wildlife extends Beast {
  habitat: string;
  constructor(
    props: BeingProps & { isCorrupted?: boolean; habitat?: string } = {},
  ) {
    super(props);
    this.habitat = props.habitat ?? "";
  }
}
