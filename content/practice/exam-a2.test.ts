import { describe, expect, it } from "vitest";
import { a2SpeakingExam, a2SpeakingExamKey } from "./exam-a2";

describe("A2 speaking exam", () => {
  it("has three timed parts with phrases for the rubric", () => {
    expect(a2SpeakingExam).toHaveLength(3);
    for (const part of a2SpeakingExam) {
      expect(part.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(part.prompt.trim().length).toBeGreaterThan(20);
      expect(part.checklist.length).toBeGreaterThanOrEqual(6);
      expect(part.prepSeconds).toBeGreaterThan(0);
      expect(part.speakSeconds).toBeGreaterThan(0);
      expect(a2SpeakingExamKey(part.id)).toContain("a2/exam-prep");
    }
  });
});
