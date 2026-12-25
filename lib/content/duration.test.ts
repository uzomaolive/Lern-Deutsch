import { describe, expect, it } from "vitest";
import { estimateLessonMinutes, estimateSectionMinutes } from "./duration";

describe("estimateLessonMinutes", () => {
  it("uses a five minute floor for tiny lessons", () => {
    expect(
      estimateLessonMinutes({ sections: 0, exercises: 0, vocab: 0 }),
    ).toBe(5);
  });

  it("adds reading, practice, and vocabulary time", () => {
    expect(
      estimateLessonMinutes({ sections: 5, exercises: 12, vocab: 12 }),
    ).toBe(15);
  });

  it("caps very large reference lessons at two hours", () => {
    expect(
      estimateLessonMinutes({ sections: 28, exercises: 300, vocab: 3913 }),
    ).toBe(120);
  });
});

describe("estimateSectionMinutes", () => {
  it("keeps a one minute floor for short sections", () => {
    expect(estimateSectionMinutes([])).toBe(1);
  });

  it("weights examples, glosses, and tables above plain paragraphs", () => {
    expect(
      estimateSectionMinutes([
        { type: "paragraph", text: "Text" },
        { type: "paragraph", text: "More text" },
      ]),
    ).toBe(2);
    expect(
      estimateSectionMinutes([
        { type: "gloss", de: "Satz", en: "Sentence", words: [] },
        { type: "example", de: "Satz", en: "Sentence" },
        { type: "table", head: ["A"], rows: [["B"]] },
      ]),
    ).toBe(6);
  });
});
