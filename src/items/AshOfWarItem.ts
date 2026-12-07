import type { Skill } from "../weapons/Skill.js";
import type { ItemProps } from "./Item.js";
import { Item } from "./Item.js";

/** Slottable item granting a combat Skill and weapon affinity. */
export class AshOfWarItem extends Item {
  constructor(props: ItemProps & { grantsAffinity: string; contains: Skill }) {
    super(props);
    this.grantsAffinity = props.grantsAffinity;
    this.contains = props.contains;
    this.affinity = props.grantsAffinity;
    this.skill = props.contains;
  }
  public readonly grantsAffinity: string;
  public readonly contains: Skill;
  public readonly affinity: string;
  public readonly skill: Skill;
}
