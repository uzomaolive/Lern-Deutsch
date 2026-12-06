import { describe, expect, it } from "vitest";
import { examPaperIds, examPaperSummaries, getExamPaper } from "./papers";

describe("exam paper slices", () => {
  it("finds the ten Goethe papers", () => {
    expect(examPaperSummaries()).toHaveLength(10);
    expect(examPaperIds()).toContain("goethe-a1-pruefung-01-alltag");
  });

  it("splits reading and listening exercises", () => {
    const paper = getExamPaper("goethe-a1-pruefung-01-alltag");
    expect(paper).not.toBeNull();
    expect(paper?.readingExercises).toHaveLength(15);
    expect(paper?.listeningExercises).toHaveLength(15);
    expect(paper?.readingSections.map((section) => section.heading)).toContain(
      "Lesen, Teil 1: Text A und Text B",
    );
    expect(paper?.listeningSections.map((section) => section.heading)).toContain(
      "Hören: Anleitung",
    );
  });

  it("rejects non-paper lessons", () => {
    expect(getExamPaper("goethe-a1-pruefung-guide")).toBeNull();
    expect(getExamPaper("missing")).toBeNull();
  });
});
