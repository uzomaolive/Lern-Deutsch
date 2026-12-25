import { describe, expect, it } from "vitest";
import {
  CEFR_LEVELS,
  LEARNING_SHORTCUTS,
  isLearningShortcutActive,
  parseLessonPath,
  resolveCurrentLesson,
  type SidebarLevel,
} from "./course";

const levels: SidebarLevel[] = [
  {
    id: "a1",
    title: "A1",
    subtitle: "Beginner",
    units: [
      {
        id: "u1",
        title: "Kapitel Eins",
        lessons: [
          {
            id: "l1",
            title: "Erste Lektion",
            status: "ready",
            exerciseCount: 2,
            durationMinutes: 12,
          },
          {
            id: "l2",
            title: "Zweite Lektion",
            status: "ready",
            exerciseCount: 1,
            durationMinutes: 8,
          },
        ],
      },
    ],
  },
];

describe("course navigation helpers", () => {
  it("parses lesson paths and rejects other routes", () => {
    expect(parseLessonPath("/l/a1/u1/l1")).toEqual({
      levelId: "a1",
      unitId: "u1",
      lessonId: "l1",
    });
    expect(parseLessonPath("/dashboard")).toBeNull();
    expect(parseLessonPath("/l/a1/u1")).toBeNull();
  });

  it("resolves the current lesson with its position in the course", () => {
    expect(resolveCurrentLesson(levels, "/l/a1/u1/l2")).toMatchObject({
      key: "a1/u1/l2",
      levelId: "a1",
      unitId: "u1",
      lessonId: "l2",
      title: "Zweite Lektion",
      unitTitle: "Kapitel Eins",
      unitIndex: 1,
      lessonNumber: 2,
    });
    expect(resolveCurrentLesson(levels, "/l/a1/u1/missing")).toBeNull();
  });

  it("lists A1 through B2", () => {
    expect(CEFR_LEVELS.map((level) => level.id)).toEqual([
      "a1",
      "a2",
      "b1",
      "b2",
    ]);
    expect(parseLessonPath("/l/b1/b1-einstieg/meinungen-aeussern")).toEqual({
      levelId: "b1",
      unitId: "b1-einstieg",
      lessonId: "meinungen-aeussern",
    });
  });

  it("marks the active learning shortcut", () => {
    expect(isLearningShortcutActive("/review", "/review")).toBe(true);
    expect(isLearningShortcutActive("/review", "/vocabulary/a2")).toBe(true);
    expect(isLearningShortcutActive("/exam", "/exam/lesen")).toBe(true);
    expect(isLearningShortcutActive("/games", "/dashboard")).toBe(false);
    expect(LEARNING_SHORTCUTS.map((item) => item.href)).toEqual([
      "/dashboard",
      "/review",
      "/practice",
      "/games",
      "/exam",
    ]);
  });
});
