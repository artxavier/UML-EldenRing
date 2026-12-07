import type { ItemKind } from "../../enums/ItemKind.js";

/** Abstract data record defining shared catalog metadata for instantiating any Item. */
export abstract class ItemCatalogEntry {
  constructor(props: ItemCatalogEntryProps) {
    this.id = props.id;
    this.kind = props.kind;
    this.name = props.name;
    this.description = props.description;
    this.maxStack = props.maxStack;
    this.runeValue = props.runeValue;
  }
  public readonly id: string;
  public readonly kind: ItemKind;
  public readonly name: string;
  public readonly description: string;
  public readonly maxStack: number;
  public readonly runeValue: number;
}

/** Shared configuration props for catalog entries. */
export interface ItemCatalogEntryProps {
  id: string;
  kind: ItemKind;
  name: string;
  description: string;
  maxStack: number;
  runeValue: number;
}
