/** Stores and clones the 8 core stats governing requirements, vitals, and damage scaling. */
export class Attributes {
  vigor: number;
  mind: number;
  endurance: number;
  strength: number;
  dexterity: number;
  intelligence: number;
  faith: number;
  arcane: number;

  constructor(init: Partial<Attributes> = {}) {
    this.vigor = init.vigor ?? 10;
    this.mind = init.mind ?? 10;
    this.endurance = init.endurance ?? 10;
    this.strength = init.strength ?? 10;
    this.dexterity = init.dexterity ?? 10;
    this.intelligence = init.intelligence ?? 10;
    this.faith = init.faith ?? 10;
    this.arcane = init.arcane ?? 10;
  }

  /** Returns a shallow copy of all 8 attribute values for safe modification. */
  clone(): Attributes {
    return new Attributes(this);
  }
}
