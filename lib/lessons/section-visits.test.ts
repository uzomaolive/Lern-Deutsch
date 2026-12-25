import { beforeEach, describe, expect, it } from "vitest";
import {
  readLastLessonSection,
  recordLessonSectionVisit,
} from "./section-visits";

describe("lesson section visits", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("records visited sections and the last viewed section", () => {
    recordLessonSectionVisit("a1/u1/l1", "section-1");
    recordLessonSectionVisit("a1/u1/l1", "section-2");
    recordLessonSectionVisit("a1/u1/l1", "section-2");

    const stored = JSON.parse(
      localStorage.getItem("lern-deutsch:lesson-sections:v1") ?? "{}",
    );
    expect(stored.visited["a1/u1/l1"]).toEqual(["section-1", "section-2"]);
    expect(readLastLessonSection("a1/u1/l1")).toBe("section-2");
    expect(readLastLessonSection("a1/u1/other")).toBeNull();
  });
});
