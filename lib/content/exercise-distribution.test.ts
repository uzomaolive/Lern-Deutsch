import { describe, expect, it } from "vitest";
import type { Exercise } from "@/content/schema";
import { distributeExercisesByPart } from "./exercise-distribution";

const exercises: Exercise[] = Array.from({ length: 79 }, (_, index) => ({
  id: `ex-${index + 1}`,
  type: "multiple-choice",
  title: `Exercise ${index + 1}`,
  instruction: "Pick one.",
  prompt: "Prompt",
  options: ["A", "B"],
  correctIndex: 0,
}));

const parts = [5, 5, 4, 4, 5].map((count) => ({
  sections: Array.from({ length: count }, () => ({})),
}));

describe("distributeExercisesByPart", () => {
  it("splits exercises into contiguous checkpoints at the end of each part", () => {
    const groups = distributeExercisesByPart(exercises, parts);

    expect(groups.map((group) => group.exercises.length)).toEqual([
      17, 17, 14, 14, 17,
    ]);
    expect(groups.flatMap((group) => group.exercises)).toEqual(exercises);
    expect(groups.map((group) => group.partIndex)).toEqual([0, 1, 2, 3, 4]);
  });

  it("keeps all exercises at the end of a single ungrouped part", () => {
    const groups = distributeExercisesByPart(exercises, [{ sections: [{}] }]);
    expect(groups).toHaveLength(1);
    expect(groups[0].exercises).toHaveLength(79);
  });

  it("never drops exercises when there are many parts", () => {
    const manyParts = Array.from({ length: 23 }, () => ({ sections: [{}] }));
    const groups = distributeExercisesByPart(exercises, manyParts);
    expect(groups.flatMap((group) => group.exercises)).toEqual(exercises);
  });
});
