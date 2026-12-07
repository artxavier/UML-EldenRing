import type { Modifier } from "../../modifiers/Modifier.js";
import type { ItemProps } from "../Item.js";
import { Equipment } from "./Equipment.js";

/** Wearable accessory granting passive attribute Modifiers while equipped. */
export class Talisman extends Equipment {
  constructor(props: ItemProps & { weight?: number; modifier: Modifier }) {
    super(props);
    this.modifier = props.modifier;
  }
  public readonly modifier: Modifier;
}
