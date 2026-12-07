import type { DamagePacket } from "../damage/DamagePacket.js";
import type { UpgradeMaterial } from "../items/materials/UpgradeMaterial.js";
import { GodSlayingState } from "./GodSlayingState.js";
import type { Weapon } from "./Weapon.js";
import type { WeaponUpgradeState } from "./WeaponUpgradeState.js";

/** Default weapon upgrade state producing standard damage until promoted at maximum forging tier. */
export class MortalForgedState implements WeaponUpgradeState {
  constructor() {}

  stamp(packet: DamagePacket): DamagePacket {
    return packet;
  }

  /** Promotes weapon to GodSlayingState when upgraded with a final stone or at maxLevel. */
  onUpgrade(weapon: Weapon, material: UpgradeMaterial): void {
    if (material.isFinal || weapon.progress.level >= weapon.progress.maxLevel) {
      weapon.changeUpgradeState(new GodSlayingState());
    }
  }
}
