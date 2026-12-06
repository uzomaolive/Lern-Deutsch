import { describe, expect, it } from "vitest";
import { repository } from "../../../index";
import type { Lesson } from "../../../schema";

const papers: Lesson[] = repository
  .getUnit("a1", "exam-prep")!
  .lessons.filter((lesson) => /^goethe-a1-pruefung-\d/.test(lesson.id));

function readingBlocks(lesson: Lesson) {
  const teil1 = lesson.sections.find(
    (section) => section.heading === "Lesen, Teil 1: Text A und Text B",
  );
  const teil3 = lesson.sections.find(
    (section) => section.heading === "Lesen, Teil 3: Schilder und Hinweise",
  );
  return { teil1, teil3 };
}

describe("Goethe A1 mock papers", () => {
  it("ships ten complete papers", () => {
    expect(papers).toHaveLength(10);
  });

  it("carries the two reading texts and five signs in every paper", () => {
    for (const paper of papers) {
      const { teil1, teil3 } = readingBlocks(paper);
      expect(teil1, paper.id).toBeDefined();
      expect(teil3, paper.id).toBeDefined();

      const paragraphs = teil1!.blocks.filter((block) => block.type === "paragraph");
      expect(paragraphs.length, paper.id).toBeGreaterThanOrEqual(3);

      const signTable = teil3!.blocks.find((block) => block.type === "table");
      expect(signTable?.type, paper.id).toBe("table");
      if (signTable?.type === "table") {
        expect(signTable.rows, paper.id).toHaveLength(5);
      }
    }
  });

  it("keeps the 15 listening and 15 reading items per paper", () => {
    for (const paper of papers) {
      const listening = paper.exercises.filter((exercise) => exercise.type === "listening");
      const reading = paper.exercises.filter(
        (exercise) => exercise.type === "multiple-choice" && exercise.title.startsWith("Lesen"),
      );
      expect(listening, paper.id).toHaveLength(15);
      expect(reading, paper.id).toHaveLength(15);
    }
  });

  it("offers a free writing task with three content points", () => {
    for (const paper of papers) {
      const writing = paper.exercises.filter((exercise) => exercise.type === "writing");
      expect(writing, paper.id).toHaveLength(1);
      if (writing[0]?.type === "writing") {
        expect(writing[0].points.length, paper.id).toBeGreaterThanOrEqual(3);
        expect(writing[0].modelAnswer.split(/\s+/).length, paper.id).toBeGreaterThanOrEqual(20);
      }
    }
  });
});
