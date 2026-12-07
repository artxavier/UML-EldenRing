import type { ResourceCost } from "../../core/ResourceCost.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import { ReusableConsumable } from "./ReusableConsumable.js";
import type { ItemProps } from "../Item.js";

/** Abstract reusable pot or perfume bottle holding limited charges replenished from inventory. */
export abstract class CraftableContainer extends ReusableConsumable {
  constructor(
    props: ItemProps & {
      maxCharges: number;
      cost: ResourceCost;
      applications?: StatusApplication[];
      requiresResting?: boolean;
    },
  ) {
    super(props);
    this.maxCharges = props.maxCharges;
    this.charges = props.maxCharges;
    this.cost = props.cost;
    this.applications = props.applications ?? [];
  }
  charges: number;
  maxCharges: number;
  cost: ResourceCost;
  applications: StatusApplication[] = [];
}
