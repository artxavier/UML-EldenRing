import { HandEquipment } from "../items/equipment/HandEquipment.js";
import { Armor } from "../items/equipment/Armor.js";
import { Talisman } from "../items/equipment/Talisman.js";
import { Ammunition } from "../items/equipment/Ammunition.js";
import type { Equipment } from "../items/equipment/Equipment.js";
import type { Spell } from "../weapons/Spell.js";
import type { Modifier } from "../modifiers/Modifier.js";
import type { ArmorSlot } from "../enums/ArmorSlot.js";
import { MeleeWeapon } from "../weapons/MeleeWeapon.js";

/** Manages active equipment slots, memorized spells, and two-handing stance validation. */
export class Loadout {
  /** True when wielding the primary MeleeWeapon with both hands. */
  public isTwoHanding = false;
  /** Active hand slots (up to 2), where index 0 is the primary main-hand armament. */
  public hands: HandEquipment[] = [];
  public armor: Map<ArmorSlot, Armor> = new Map();
  public talismans: Talisman[] = [];
  public ammunition: Ammunition[] = [];
  public memorizedSpells: Spell[] = [];

  /** Equips gear into its designated slot (rotating oldest if full) and resets invalid two-handing. */
  equip(equipment: Equipment): void {
    if (equipment instanceof HandEquipment) {
      if (this.hands.length >= 2) this.hands.shift();
      this.hands.push(equipment);

      if (this.isTwoHanding && !this.canTwoHandMainWeapon()) {
        this.isTwoHanding = false;
      }
      return;
    }

    if (equipment instanceof Armor) {
      this.armor.set(equipment.slot, equipment);
      return;
    }

    if (equipment instanceof Talisman) {
      if (this.talismans.length >= 4) this.talismans.shift();
      this.talismans.push(equipment);
      return;
    }

    if (equipment instanceof Ammunition) {
      if (this.ammunition.length >= 2) this.ammunition.shift();
      this.ammunition.push(equipment);
    }
  }

  /** Enables two-handing only if hands[0] is a MeleeWeapon with canTwoHand set to true. */
  setTwoHanding(enabled: boolean): boolean {
    if (!enabled) {
      this.isTwoHanding = false;
      return true;
    }
    if (!this.canTwoHandMainWeapon()) {
      this.isTwoHanding = false;
      return false;
    }
    this.isTwoHanding = true;
    return true;
  }

  get totalPoise(): number {
    let total = 0;
    for (const piece of this.armor.values()) {
      total += piece.poise;
    }
    return total;
  }

  get modifiers(): Modifier[] {
    return this.talismans.map((talisman) => talisman.modifier);
  }

  private canTwoHandMainWeapon(): boolean {
    const mainHand = this.hands[0];
    return mainHand instanceof MeleeWeapon && mainHand.canTwoHand;
  }
}
