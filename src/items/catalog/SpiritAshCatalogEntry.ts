import type { SpiritTemplate } from "../../beings/SpiritTemplate.js";
import type { ResourceCost } from "../../core/ResourceCost.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";
/** Catalog entry for a spirit ash summon. */
export class SpiritAshCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      template: SpiritTemplate;
      summonCost: ResourceCost;
    },
  ) {
    super(props);
    this.template = props.template;
    this.summonCost = props.summonCost;
  }
  public readonly template: SpiritTemplate;
  public readonly summonCost: ResourceCost;
}
