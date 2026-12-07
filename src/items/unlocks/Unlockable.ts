import type { Being } from "../../beings/Being.js";
/** Interface for permanent progression unlocks granted by KeyItems to a bearer. */
export interface Unlockable {
  unlockFor(bearer: Being): void;
}
