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
    expect(paper?.readingExercises).toHaveLength(16);
    expect(paper?.listeningExercises).toHaveLength(16);
    expect(paper?.readingSections.map((section) => section.heading)).toContain(
      "Lesen, Teil 1: Text A und Text B",
    );
    expect(paper?.listeningSections.map((section) => section.heading)).toContain(
      "Hören: Anleitung",
    );
  });

  it("finds and slices the ten A2 papers", () => {
    expect(examPaperSummaries("a2")).toHaveLength(10);
    expect(examPaperIds("a2")).toContain("goethe-a2-pruefung-01-alltag");
    const paper = getExamPaper("goethe-a2-pruefung-01-alltag", "a2");
    expect(paper).not.toBeNull();
    expect(paper?.readingExercises).toHaveLength(16);
    expect(paper?.listeningExercises).toHaveLength(16);
    expect(paper?.readingSections).toHaveLength(3);
  });

  it("rejects non-paper lessons", () => {
    expect(getExamPaper("goethe-a1-pruefung-guide")).toBeNull();
    expect(getExamPaper("goethe-a2-pruefung-guide", "a2")).toBeNull();
    expect(getExamPaper("missing")).toBeNull();
  });
});
