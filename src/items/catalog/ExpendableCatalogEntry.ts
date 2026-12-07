import type { ExpendableKind } from "../../enums/ExpendableKind.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import type { Modifier } from "../../modifiers/Modifier.js";
import type { ResourceCost } from "../../core/ResourceCost.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";

/** Catalog entry for a one-use consumable. */
export class ExpendableCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      consumableKind: ExpendableKind;
      durationTurns?: number;
      scalingFactor?: number;
      projectileCount?: number;
      curesStatusNames?: string[];
      applications?: StatusApplication[];
      modifier?: Modifier;
      cost?: ResourceCost;
    },
  ) {
    super(props);
    this.consumableKind = props.consumableKind;
    this.durationTurns = props.durationTurns;
    this.scalingFactor = props.scalingFactor;
    this.projectileCount = props.projectileCount;
    this.curesStatusNames = props.curesStatusNames ?? [];
    this.applications = props.applications ?? [];
    this.modifier = props.modifier;
    this.cost = props.cost;
  }
  public readonly consumableKind: ExpendableKind;
  public readonly durationTurns: number | undefined;
  public readonly scalingFactor: number | undefined;
  public readonly projectileCount: number | undefined;
  public readonly curesStatusNames: string[];
  public readonly applications: StatusApplication[];
  public readonly modifier: Modifier | undefined;
  public readonly cost: ResourceCost | undefined;
}
