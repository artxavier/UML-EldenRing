import { Item, type ItemProps } from "../Item.js";
/** Abstract base class for crafting and smithing resources. */
export abstract class Material extends Item {
  constructor(props: ItemProps) {
    super(props);
  }
}
