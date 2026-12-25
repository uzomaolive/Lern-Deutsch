import type { Exercise } from "@/content/schema";

export interface ExercisePracticeGroup {
  partIndex: number;
  exercises: Exercise[];
}

interface PartWithSections {
  sections: ReadonlyArray<unknown>;
}

/**
 * Splits authored exercises into contiguous practice checkpoints at the end
 * of each lesson part, keeping the lesson order and every exercise once.
 */
export function distributeExercisesByPart(
  exercises: Exercise[],
  parts: ReadonlyArray<PartWithSections>,
): ExercisePracticeGroup[] {
  if (parts.length <= 1) {
    return [{ partIndex: 0, exercises: [...exercises] }];
  }

  const weights = parts.map((part) => Math.max(1, part.sections.length));
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  const groups: ExercisePracticeGroup[] = [];
  let start = 0;
  let cumulative = 0;

  parts.forEach((_, partIndex) => {
    cumulative += weights[partIndex];
    const end =
      partIndex === parts.length - 1
        ? exercises.length
        : Math.round((cumulative / totalWeight) * exercises.length);
    groups.push({
      partIndex,
      exercises: exercises.slice(start, Math.max(start, end)),
    });
    start = Math.max(start, end);
  });

  return groups;
}
