import { describe, expect, it } from "vitest";
import { repository } from "../../../index";
import type { Lesson } from "../../../schema";

const unit = repository.getUnit("a2", "exam-prep")!;
const papers: Lesson[] = unit.lessons.filter((lesson) =>
  /^goethe-a2-pruefung-\d/.test(lesson.id),
);

describe("A2 exam prep", () => {
  it("ships a guide and ten complete mock papers", () => {
    expect(unit.lessons).toHaveLength(11);
    expect(papers).toHaveLength(10);
    expect(unit.lessons.some((lesson) => lesson.id === "goethe-a2-pruefung-guide")).toBe(true);
  });

  it("keeps every paper between 40 and 50 exercises", () => {
    for (const paper of papers) {
      expect(paper.exercises.length, paper.id).toBeGreaterThanOrEqual(40);
      expect(paper.exercises.length, paper.id).toBeLessThanOrEqual(50);
    }
  });

  it("covers all four exam sections in every paper", () => {
    for (const paper of papers) {
      const listening = paper.exercises.filter(
        (exercise) => exercise.type === "listening" && !exercise.title.startsWith("Zusatz"),
      );
      const reading = paper.exercises.filter(
        (exercise) =>
          exercise.type === "multiple-choice" &&
          exercise.title.startsWith("Lesen"),
      );
      const writing = paper.exercises.filter(
        (exercise) => exercise.type === "writing" && !exercise.title.startsWith("Zusatz"),
      );
      const speaking = paper.exercises.filter((exercise) =>
        exercise.title.startsWith("Sprechen"),
      );
      expect(listening, paper.id).toHaveLength(15);
      expect(reading, paper.id).toHaveLength(15);
      expect(writing, paper.id).toHaveLength(2);
      expect(speaking.length, paper.id).toBeGreaterThanOrEqual(4);
    }
  });

  it("includes reading texts, signs, and two writing tasks per paper", () => {
    for (const paper of papers) {
      const readingSections = paper.sections.filter((section) =>
        section.heading.startsWith("Lesen, Teil"),
      );
      expect(readingSections.length, paper.id).toBe(3);
      const signSection = readingSections.find((section) =>
        section.heading.startsWith("Lesen, Teil 3"),
      );
      const signTable = signSection?.blocks.find((block) => block.type === "table");
      expect(signTable?.type, paper.id).toBe("table");
      if (signTable?.type === "table") {
        expect(signTable.rows, paper.id).toHaveLength(5);
      }

      const writing = paper.exercises.filter(
        (exercise) => exercise.type === "writing" && !exercise.title.startsWith("Zusatz"),
      );
      for (const exercise of writing) {
        if (exercise.type !== "writing") continue;
        expect(exercise.points.length, exercise.id).toBe(3);
        expect(exercise.modelAnswer.split(/\s+/).length, exercise.id).toBeGreaterThanOrEqual(25);
      }
    }
  });

  it("varies exercise types and includes extra practice", () => {
    for (const paper of papers) {
      const types = new Set(paper.exercises.map((exercise) => exercise.type));
      for (const type of [
        "listening",
        "multiple-choice",
        "writing",
        "word-order",
        "matching",
        "fill-blank",
      ] as const) {
        expect(types.has(type), `${paper.id} missing ${type}`).toBe(true);
      }
      const extra = paper.exercises.filter((exercise) =>
        exercise.title.startsWith("Zusatz"),
      );
      expect(extra, paper.id).toHaveLength(6);
    }
  });

  it("gives the guide teaching sections, vocabulary, and practice", () => {
    const guide = unit.lessons.find((lesson) => lesson.id === "goethe-a2-pruefung-guide");
    expect(guide?.status).toBe("ready");
    expect(guide?.sections.length).toBeGreaterThanOrEqual(4);
    expect(guide?.vocab.length).toBeGreaterThanOrEqual(10);
    expect(guide?.exercises.length).toBeGreaterThanOrEqual(10);
  });
});
