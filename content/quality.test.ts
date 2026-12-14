import { describe, expect, it } from "vitest";
import { repository } from "./index";
import { resolveExerciseExplanation } from "@/lib/content/explanations";
import { survivalCategories } from "./survival";
import { didYouKnowFacts } from "./facts";
import { placementQuestions } from "./placement";
import { sentenceStages } from "./sentence-construction";

function allReadyLessons() {
  return repository.readyLessons();
}

describe("content quality", () => {
  it("resolves an English and German explanation for every exercise", () => {
    for (const { level, unit, lesson } of allReadyLessons()) {
      for (const exercise of lesson.exercises) {
        if (exercise.type === "matching" || exercise.type === "flashcard") continue;
        const correct = resolveExerciseExplanation(exercise, "correct");
        const wrong = resolveExerciseExplanation(exercise, "wrong");
        expect(correct.en.trim().length, `${level.id}/${unit.id}/${lesson.id}:${exercise.id}`).toBeGreaterThan(10);
        expect(correct.de.trim().length, `${level.id}/${unit.id}/${lesson.id}:${exercise.id}`).toBeGreaterThan(10);
        expect(wrong.en.trim().length, `${level.id}/${unit.id}/${lesson.id}:${exercise.id}`).toBeGreaterThan(10);
        expect(wrong.de.trim().length, `${level.id}/${unit.id}/${lesson.id}:${exercise.id}`).toBeGreaterThan(10);
      }
    }
  });

  it("keeps authored lesson content free of em and en dashes", () => {
    for (const { level, unit, lesson } of allReadyLessons()) {
      const content = JSON.stringify({
        title: lesson.title,
        summary: lesson.summary,
        sections: lesson.sections,
        vocab: lesson.vocab,
        exercises: lesson.exercises,
      });
      expect(content, `${level.id}/${unit.id}/${lesson.id}`).not.toMatch(/[–—]/);
    }
  });

  it("keeps reference and exercise content free of em and en dashes", () => {
    for (const [label, data] of [
      ["survival", survivalCategories],
      ["facts", didYouKnowFacts],
      ["placement", placementQuestions],
      ["sentence construction", sentenceStages],
    ] as const) {
      expect(JSON.stringify(data), label).not.toMatch(/[–—]/);
    }
  });

  it("keeps survival dialogues in a consistent register", () => {
    for (const category of survivalCategories) {
      for (const line of category.dialogue) {
        expect(
          line.register === category.dialogueRegister || line.register === "neutral",
          `${category.id}: ${line.speaker}: ${line.de}`,
        ).toBe(true);
      }
    }
  });
});
