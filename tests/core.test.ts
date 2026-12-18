import { test } from "node:test";
import assert from "node:assert/strict";
import { planFuel, demoResult } from "../src/core.ts";

test("demo: 70 kg, 2 h high intensity", () => {
  const d: any = demoResult();
  assert.equal(d.preCarbsG, 140);
  assert.equal(d.duringCarbsPerHourG, 60);
  assert.equal(d.duringCarbsTotalG, 120);
  assert.equal(d.postProteinG, 21);
  assert.equal(d.timeline.length, 3);
});
test("short easy session needs no during fuel", () => {
  const d: any = planFuel({ durationMin: 30, intensity: "low" });
  assert.equal(d.duringCarbsPerHourG, 0);
  assert.match(d.timeline[1].examples, /no fuel/);
});
test("very long hard session raises carbs to 90 g/h", () => {
  assert.equal((planFuel({ durationMin: 180, intensity: "high" }) as any).duringCarbsPerHourG, 90);
});
test("sweat rate scales fluid and sodium", () => {
  const lo: any = planFuel({ sweatRate: "low", durationMin: 90 });
  const hi: any = planFuel({ sweatRate: "high", durationMin: 90 });
  assert.ok(hi.fluidDuringPerHourMl > lo.fluidDuringPerHourMl);
  assert.ok(hi.sodiumMgPerHour > lo.sodiumMgPerHour);
  assert.ok(hi.fluidAfterMl > lo.fluidAfterMl);
});
test("body mass scales pre and post targets", () => {
  const small: any = planFuel({ weightKg: 50, durationMin: 120 });
  const big: any = planFuel({ weightKg: 90, durationMin: 120 });
  assert.ok(big.preCarbsG > small.preCarbsG && big.postProteinG > small.postProteinG);
});
test("validation rejects bad input", () => {
  assert.throws(() => planFuel({ weightKg: 10 }));
  assert.throws(() => planFuel({ durationMin: 500 }));
  assert.throws(() => planFuel({ intensity: "max" }));
  assert.throws(() => planFuel({ sweatRate: "lots" }));
});
test("demo is deterministic and carries the disclaimer note", () => {
  assert.deepEqual(demoResult(), demoResult());
  assert.match((demoResult() as any).note, /not dietetic advice/);
});
