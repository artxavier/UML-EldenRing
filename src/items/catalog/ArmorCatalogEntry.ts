import type { ArmorSlot } from "../../enums/ArmorSlot.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import type { DamageType } from "../../enums/DamageType.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";
/** Catalog entry for protective armor. */
export class ArmorCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      slot: ArmorSlot;
      poise: number;
      weight: number;
      damageNegation: ReadonlyMap<DamageType, number>;
      resistance: ReadonlyMap<string, number>;
    },
  ) {
    super(props);
    this.slot = props.slot;
    this.poise = props.poise;
    this.weight = props.weight;
    this.damageNegation = props.damageNegation;
    this.resistance = props.resistance;
  }
  public readonly slot: ArmorSlot;
  public readonly poise: number;
  public readonly weight: number;
  public readonly damageNegation: ReadonlyMap<DamageType, number>;
  public readonly resistance: ReadonlyMap<string, number>;
}
