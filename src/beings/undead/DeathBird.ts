import type { BeingProps } from "../Being.js";
import { NormalState } from "../../states/NormalState.js";
import { Undead } from "./Undead.js";

/** Ghostflame-wielding undead harbinger capable of reanimating after defeat. */
export class DeathBird extends Undead {
  ghostflameIntensity: number = 1;
  riteRole: string = "Keeper of Ghostflame";

  constructor(
    props: BeingProps & {
      deathAffinity?: number;
      ghostflameIntensity?: number;
      riteRole?: string;
    } = {},
  ) {
    super(props);
    this.ghostflameIntensity = props.ghostflameIntensity ?? 1;
    this.riteRole = props.riteRole ?? "Keeper of Ghostflame";
  }

  /** Restores partial HP and returns the DeathBird to NormalState after defeat. */
  reanimate(): void {
    this.vitals.currentHp = Math.max(1, Math.floor(this.vitals.maxHp * 0.5));
    this.changeState(new NormalState());
  }
}
