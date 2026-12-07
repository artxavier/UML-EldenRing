import type { UpgradeRecord } from "./UpgradeRecord.js";

/** Tracks current upgrade level, maximum cap, and historical UpgradeRecords. */
export class UpgradeProgress {
  public level: number = 0;
  public history: UpgradeRecord[] = [];

  constructor(public readonly maxLevel: number) {}
  canAdvance(): boolean {
    return this.level < this.maxLevel;
  }
  /** Increments level by 1 and appends the audit record to history. */
  advance(record: UpgradeRecord): void {
    if (this.canAdvance()) {
      this.level++;
      this.history.push(record);
    }
  }
}
