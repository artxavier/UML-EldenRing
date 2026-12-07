/** Represents an allegiance group with symmetric hostility rules preventing friendly fire. */
export class Faction {
  public readonly name: string;
  private readonly hostileTo: Set<Faction> = new Set();

  constructor(name: string, hostileFactions: Faction[] = []) {
    this.name = name;
    for (const faction of hostileFactions) {
      this.addHostile(faction);
    }
  }

  public addHostile(other: Faction, mutual = true): void {
    if (other.name === this.name) return;

    this.hostileTo.add(other);
    if (mutual && !other.isHostileTo(this)) {
      other.addHostile(this, false);
    }
  }

  /** Returns false for the same faction and checks symmetric hostility entries. */
  public isHostileTo(other: Faction): boolean {
    if (other === this || other.name === this.name) {
      return false;
    }

    for (const hostile of this.hostileTo) {
      if (hostile === other || hostile.name === other.name) {
        return true;
      }
    }

    return false;
  }
}
