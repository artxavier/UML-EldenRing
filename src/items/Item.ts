import type { ItemKind } from "../enums/ItemKind.js";

/** Abstract root class for all inventory items with identity, stack limits, and rune value. */
export abstract class Item {
  public readonly id: string;
  public readonly kind: ItemKind;
  public readonly name: string;
  public readonly description: string;
  public readonly maxStack: number;
  public readonly runeValue: number;
  public readonly requiresResting: boolean | undefined;

  constructor(props: ItemProps) {
    this.id = props.id;
    this.kind = props.kind;
    this.name = props.name;
    this.description = props.description;
    this.maxStack = props.maxStack;
    this.runeValue = props.runeValue;
    this.requiresResting = props.requiresResting;
  }
}

/** Shared configuration props for all inventory items. */
export interface ItemProps {
  id: string;
  kind: ItemKind;
  name: string;
  description: string;
  maxStack: number;
  runeValue: number;
  requiresResting?: boolean;
}
