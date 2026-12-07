import type { CrystalTear } from "../materials/CrystalTear.js";
import type { Combatant } from "../../beings/Combatant.js";
import type { Effect } from "../../effects/Effect.js";
import type { ItemProps } from "../Item.js";
import type { UpgradeProgress } from "../upgrade/UpgradeProgress.js";
import { Flask } from "./Flask.js";
import { Modifier } from "../../modifiers/Modifier.js";

/** Customizable flask applying the Modifiers of all mixed CrystalTears upon consumption. */
export class WondrousPhysickFlask extends Flask {
  constructor(
    props: ItemProps & {
      mixes?: CrystalTear[];
      baseHealAmount?: number;
      baseFpRestoreAmount?: number;
      maxCharges: number;
      potencyMultiplier?: number;
      progress?: UpgradeProgress;
    },
  ) {
    super(props);
    this.mixes = props.mixes ?? [];
  }
  public readonly mixes: readonly CrystalTear[];
  protected produceEffects(_actor: Combatant, target: Combatant): Effect[] {
    for (const tear of this.mixes) {
      target.core.activeModifiers.push(
        new Modifier(
          `Wondrous Physick ${tear.tearEffect}`,
          tear.modifier.additive,
          tear.modifier.multiplicative,
          tear.modifier.remainingTurns,
        ),
      );
    }
    return [];
  }
}
