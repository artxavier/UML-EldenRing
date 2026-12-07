import type { Being } from "../beings/Being.js";
/** Represents a sacred consort marriage binding a sovereign to a consort within an Age. */
export class Union {
  constructor(
    public readonly vowTitle: string,
    public readonly sovereign: Being,
    public readonly consort: Being,
  ) {}
}
