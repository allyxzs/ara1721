// core.ts — sports fueling planner. Pure, deterministic, zero deps.
export interface FuelInput { weightKg?: number; durationMin?: number; intensity?: string; sweatRate?: string }

export function planFuel(input: FuelInput) {
  const weight = input.weightKg ?? 70;
  const duration = input.durationMin ?? 60;
  const intensity = input.intensity ?? "moderate";
  const sweat = input.sweatRate ?? "medium";
  if (!Number.isFinite(weight) || weight < 35 || weight > 180) throw new Error("weightKg must be between 35 and 180");
  if (!Number.isFinite(duration) || duration < 15 || duration > 360) throw new Error("durationMin must be between 15 and 360");
  if (!["low", "moderate", "high"].includes(intensity)) throw new Error("intensity must be low, moderate or high");
  if (!["low", "medium", "high"].includes(sweat)) throw new Error("sweatRate must be low, medium or high");
  const preCarbsG = Math.round(weight * (duration >= 90 ? 2 : 1));
  let duringPerHour = 0;
  if (duration >= 45) duringPerHour = intensity === "low" ? 30 : intensity === "moderate" ? 45 : 60;
  if (duration >= 150 && intensity === "high") duringPerHour = 90;
  const duringTotal = Math.round(duringPerHour * duration / 60);
  const postProteinG = Math.round(weight * 0.3);
  const postCarbsG = Math.round(weight * 1.0);
  const fluidPreMl = Math.round(weight * 6 / 10) * 10;
  const fluidPerHour = sweat === "low" ? 400 : sweat === "medium" ? 700 : 1000;
  const fluidDuringTotal = Math.round(fluidPerHour * duration / 60);
  const fluidAfterMl = Math.round(fluidDuringTotal * 1.25 / 10) * 10;
  const sodium = sweat === "low" ? 300 : sweat === "medium" ? 600 : 900;
  const timeline = [
    { when: "2-3 h before", carbsG: preCarbsG, fluidMl: fluidPreMl,
      examples: "Rice or pasta bowl, bread with jam, banana, juice; water with a pinch of salt" },
    { when: "during", carbsG: duringTotal, fluidMl: fluidDuringTotal,
      examples: duringPerHour === 0 ? "Water to thirst; a short session needs no fuel"
        : "Sports drink, gels, chews, banana or dates spread every 20-30 min" },
    { when: "within 2 h after", carbsG: postCarbsG, fluidMl: fluidAfterMl,
      examples: "Meal with " + postProteinG + " g protein: eggs, yogurt, tofu, chicken or beans plus carbs and salty food" },
  ];
  return { agent: "ara1721", preCarbsG, duringCarbsPerHourG: duringPerHour, duringCarbsTotalG: duringTotal,
    postProteinG, postCarbsG, fluidPreMl, fluidDuringPerHourMl: fluidPerHour, fluidAfterMl,
    sodiumMgPerHour: sodium, timeline,
    note: "Estimates for general education, not dietetic advice. Practice fueling in training before race day." };
}
export function demoResult() { return planFuel({ weightKg: 70, durationMin: 120, intensity: "high", sweatRate: "medium" }); }
