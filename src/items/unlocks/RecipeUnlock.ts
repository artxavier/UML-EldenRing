import type { Being } from "../../beings/Being.js";
import type { Unlockable } from "./Unlockable.js";
/** Unlocks a crafting recipe ID for the bearer. */
export class RecipeUnlock implements Unlockable {
  constructor(public readonly recipeId: string) {}
  unlockFor(bearer: Being): void {
    if (!bearer.unlockedRecipes.includes(this.recipeId)) {
      bearer.unlockedRecipes.push(this.recipeId);
    }
  }
}
