import { Material } from "./Material.js";
import type { Modifier } from "../../modifiers/Modifier.js";
import type { ItemProps } from "../Item.js";
/** Alchemical tear mixed into a Wondrous Physick Flask to grant temporary attribute Modifiers. */
export class CrystalTear extends Material {
  constructor(props: ItemProps & { modifier: Modifier; tearEffect?: string }) {
    super(props);
    this.modifier = props.modifier;
    this.tearEffect = props.tearEffect ?? "";
  }
  public readonly modifier: Modifier;
  tearEffect: string;
}
