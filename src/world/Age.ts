import type { Being } from "../beings/Being.js";
import type { Region } from "./Region.js";
import type { Union } from "./Union.js";
import type { OuterGod } from "../beings/divinity/OuterGod.js";

/** Represents a ruling cosmic order governed by a sovereign, capital region, union, and Outer God. */
export class Age {
  constructor(
    public readonly name: string,
    public orderTitle: string,
    public readonly sovereign: Being,
    public readonly capital: Region,
    union: Union | undefined = undefined,
    godPraised: OuterGod | undefined = undefined,
  ) {
    this.union = union;
    this.patronGod = godPraised;
  }
  public readonly union: Union | undefined;
  public readonly patronGod: OuterGod | undefined;
}
