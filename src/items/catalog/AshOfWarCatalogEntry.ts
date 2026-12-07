import type { Skill } from "../../weapons/Skill.js";
import type { ItemKind } from "../../enums/ItemKind.js";
import {
  ItemCatalogEntry,
  type ItemCatalogEntryProps,
} from "./ItemCatalogEntry.js";
/** Catalog entry for an Ash of War. */
export class AshOfWarCatalogEntry extends ItemCatalogEntry {
  constructor(
    props: ItemCatalogEntryProps & {
      grantsAffinity: string;
      skill: Skill;
    },
  ) {
    super(props);
    this.grantsAffinity = props.grantsAffinity;
    this.skill = props.skill;
  }
  public readonly grantsAffinity: string;
  public readonly skill: Skill;
}
