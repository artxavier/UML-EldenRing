import type { DamageType } from "../../enums/DamageType.js";
import type { StatusEffect } from "../../status/StatusEffect.js";
import type { ArmorSlot } from "../../enums/ArmorSlot.js";
import type { ItemProps } from "../Item.js";
import { Equipment } from "./Equipment.js";

/** Protective gear piece assigned to an ArmorSlot providing poise, damage negation, and status resistance. */
export class Armor extends Equipment {
  constructor(
    props: ItemProps & {
      weight?: number;
      damageNegation?: Map<DamageType, number>;
      resistance?: Map<StatusEffect, number>;
      poise: number;
      slot: ArmorSlot;
    },
  ) {
    super(props);
    this.damageNegation = props.damageNegation ?? new Map();
    this.resistance = props.resistance ?? new Map();
    this.negations = this.damageNegation;
    this.resistances = this.resistance;
    this.poise = props.poise;
    this.slot = props.slot;
  }
  public readonly damageNegation: ReadonlyMap<DamageType, number>;
  public readonly resistance: ReadonlyMap<StatusEffect, number>;
  public readonly negations: ReadonlyMap<DamageType, number>;
  public readonly resistances: ReadonlyMap<StatusEffect, number>;
  public readonly poise: number;
  public readonly slot: ArmorSlot;
}
