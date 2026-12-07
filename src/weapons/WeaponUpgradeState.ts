import type { Weapon } from "./Weapon.js";
import type { UpgradeMaterial } from "../items/materials/UpgradeMaterial.js";
import type { DamagePacket } from "../damage/DamagePacket.js";

/** State pattern interface controlling godSlaying stamping and final-tier promotion on a Weapon. */
export interface WeaponUpgradeState {
  stamp(packet: DamagePacket): DamagePacket;
  onUpgrade(weapon: Weapon, material: UpgradeMaterial): void;
}
