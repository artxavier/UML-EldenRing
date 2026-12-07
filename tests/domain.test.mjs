import assert from "node:assert/strict";
import test from "node:test";
import {
  DamagePacket,
  DamageType,
  DamagedEvent,
  FallenEvent,
  FallenState,
  Inventory,
  Item,
  ItemKind,
  MortalFactory,
  MortalVariant,
  ResourceCost,
  StateChangedEvent,
  Vitals,
} from "../dist/index.js";

class TestItem extends Item {
  constructor(id, maxStack) {
    super({
      id,
      kind: ItemKind.CRAFTING_MATERIAL,
      name: id,
      description: "",
      maxStack,
      runeValue: 0,
    });
  }
}

test("DamagePacket sums damage and creates a god-slaying copy", () => {
  const packet = new DamagePacket(
    new Map([
      [DamageType.STANDARD, 30],
      [DamageType.FIRE, 15],
    ]),
    [],
    6,
  );

  const godSlayingPacket = packet.withGodSlaying();

  assert.equal(packet.totalDamage, 45);
  assert.equal(packet.godSlaying, false);
  assert.equal(godSlayingPacket.totalDamage, 45);
  assert.equal(godSlayingPacket.godSlaying, true);
});

test("Vitals clamp damage and reject unaffordable costs without partial spending", () => {
  const vitals = new Vitals(100, 100, 5, 10, 3, 10, 4, 8);

  vitals.receive(new DamagePacket(new Map([[DamageType.STANDARD, 120]]), [], 9));

  assert.equal(vitals.currentHp, 0);
  assert.equal(vitals.currentPoise, 0);
  assert.equal(vitals.spendCost(new ResourceCost(4, 2)), false);
  assert.equal(vitals.currentStamina, 3);
  assert.equal(vitals.currentFp, 5);
});

test("Inventory splits stackable items and rejects removals beyond stock", () => {
  const inventory = new Inventory();
  const item = new TestItem("smithing-fragment", 10);

  assert.equal(inventory.add(item, 12), true);
  assert.deepEqual(
    inventory.stacks.map((stack) => stack.quantity),
    [10, 2],
  );
  assert.equal(inventory.has(item, 12), true);

  assert.equal(inventory.remove(item, 11), true);
  assert.deepEqual(
    inventory.stacks.map((stack) => stack.quantity),
    [1],
  );
  assert.equal(inventory.remove(item, 2), false);
  assert.equal(inventory.has(item, 1), true);
});

test("A being that reaches zero HP becomes Fallen and notifies observers", () => {
  const human = new MortalFactory().createBeing(MortalVariant.HUMAN);
  human.vitals.maxHp = 100;
  human.vitals.currentHp = 100;
  const events = [];
  human.attach({
    update(_subject, event) {
      events.push(event);
    },
  });

  human.receiveDamage(
    new DamagePacket(new Map([[DamageType.STANDARD, 100]])),
  );

  assert.ok(human.state instanceof FallenState);
  assert.ok(events.some((event) => event instanceof DamagedEvent));
  assert.ok(events.some((event) => event instanceof StateChangedEvent));
  assert.ok(events.some((event) => event instanceof FallenEvent));
});
