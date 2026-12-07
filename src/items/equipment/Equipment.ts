import { Item, type ItemProps } from "../Item.js";

/** Abstract base class for wearable or equippable gear carrying a weight value. */
export abstract class Equipment extends Item {
  public readonly weight: number;
  constructor(props: ItemProps & { weight?: number }) {
    super(props);
    this.weight = props.weight ?? 0;
  }
}
