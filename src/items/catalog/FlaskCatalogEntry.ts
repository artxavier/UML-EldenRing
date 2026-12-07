import type { FlaskKind } from "../../enums/FlaskKind.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";

/** Catalog entry for a replenished flask item. */
export class FlaskCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      flaskKind: FlaskKind;
      maxCharges: number;
      potencyMultiplier: number;
      baseHealAmount?: number;
      baseFpRestoreAmount?: number;
    },
  ) {
    super(props);
    this.flaskKind = props.flaskKind;
    this.maxCharges = props.maxCharges;
    this.potencyMultiplier = props.potencyMultiplier;
    this.baseHealAmount = props.baseHealAmount;
    this.baseFpRestoreAmount = props.baseFpRestoreAmount;
  }
  public readonly flaskKind: FlaskKind;
  public readonly maxCharges: number;
  public readonly potencyMultiplier: number;
  public readonly baseHealAmount: number | undefined;
  public readonly baseFpRestoreAmount: number | undefined;
}
