/** Manages a being's rune balance, validating available funds before spending. */
export class Wallet {
  constructor(public runes = 0) {}

  add(amount: number): void {
    this.runes += amount;
  }

  /** Deducts runes if sufficient balance exists, returning false otherwise. */
  spend(amount: number): boolean {
    if (this.runes >= amount) {
      this.runes -= amount;
      return true;
    }
    return false;
  }
}
