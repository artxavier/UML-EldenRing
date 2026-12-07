import type { DamagePacket } from "../damage/DamagePacket.js";
import type { UpgradeMaterial } from "../items/materials/UpgradeMaterial.js";
import type { Weapon } from "./Weapon.js";
import type { WeaponUpgradeState } from "./WeaponUpgradeState.js";

/** Peak weapon upgrade state stamping every outgoing DamagePacket with the godSlaying property. */
export class GodSlayingState implements WeaponUpgradeState {
  constructor() {}

  stamp(packet: DamagePacket): DamagePacket {
    return packet.withGodSlaying();
  }

  onUpgrade(_weapon: Weapon, _material: UpgradeMaterial): void {}
}
