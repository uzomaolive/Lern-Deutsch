import { describe, expect, it } from "vitest";
import { estimateLessonMinutes } from "./duration";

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
