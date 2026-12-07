import { Material } from "./Material.js";
import type { CraftingMaterialKind } from "../../enums/CraftingMaterialKind.js";
import type { ItemProps } from "../Item.js";
/** Gatherable flora, fauna, or mineral resource used in item crafting recipes. */
export class CraftingMaterial extends Material {
  constructor(
    props: ItemProps & {
      materialKind: CraftingMaterialKind;
      rarityTier?: number;
    },
  ) {
    super(props);
    this.materialKind = props.materialKind;
    this.rarityTier = props.rarityTier ?? 0;
  }
  public readonly materialKind: CraftingMaterialKind;
  public readonly rarityTier: number;
}
