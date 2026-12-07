import type { ReusableKind } from "../../enums/ReusableKind.js";
import type { StatusApplication } from "../../status/StatusApplication.js";
import type { ResourceCost } from "../../core/ResourceCost.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";

/** Catalog entry for a reusable consumable. */
export class ReusableCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      consumableKind: ReusableKind;
      requiresResting: boolean;
      cost: ResourceCost;
      applications?: StatusApplication[];
      maxCharges?: number;
      containerTier?: string;
      areaRadius?: number;
      cooldownTurns?: number;
    },
  ) {
    super(props);
    this.consumableKind = props.consumableKind;
    this.requiresResting = props.requiresResting;
    this.cost = props.cost;
    this.applications = props.applications ?? [];
    this.maxCharges = props.maxCharges;
    this.containerTier = props.containerTier;
    this.areaRadius = props.areaRadius;
    this.cooldownTurns = props.cooldownTurns;
  }
  public readonly consumableKind: ReusableKind;
  public readonly requiresResting: boolean;
  public readonly cost: ResourceCost;
  public readonly applications: StatusApplication[];
  public readonly maxCharges: number | undefined;
  public readonly containerTier: string | undefined;
  public readonly areaRadius: number | undefined;
  public readonly cooldownTurns: number | undefined;
}
