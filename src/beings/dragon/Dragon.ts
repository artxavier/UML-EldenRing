import type { DamageType } from "../../enums/DamageType.js";
import { Being as BaseBeing, type BeingProps } from "../Being.js";

/** Abstract draconic entity aligned with a specific elemental DamageType. */
export abstract class Dragon extends BaseBeing {
  element: DamageType;
  constructor(props: BeingProps & { element?: DamageType } = {}) {
    super(props);
    this.element = props.element ?? 0;
  }
}
