import { describe, expect, it } from "vitest";
import { buildSidebarLevels } from "./course-data";

describe("buildSidebarLevels", () => {
  it("builds slim level metadata with durations and exercise counts", () => {
    const levels = buildSidebarLevels();

    expect(levels.map((level) => level.id)).toEqual(["a1", "a2", "b1"]);
    const a1 = levels[0];
    expect(a1.units.length).toBeGreaterThan(0);
    const lesson = a1.units[0].lessons[0];
    expect(lesson.title).toBe("Hallo und Guten Tag");
    expect(lesson.status).toBe("ready");
    expect(lesson.exerciseCount).toBeGreaterThan(0);
    expect(lesson.durationMinutes).toBeGreaterThanOrEqual(5);
    expect(lesson.durationMinutes).toBeLessThanOrEqual(120);
  });
});
