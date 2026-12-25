import { describe, expect, it } from "vitest";
import { emptyState } from "@/lib/progress/store";
import {
  collectExerciseStats,
  lessonProgressFromStats,
  unitProgressFromStats,
} from "./course-progress";

describe("course progress helpers", () => {
  it("groups exercise records by lesson and counts completed exercises", () => {
    const state = {
      ...emptyState(),
      exercises: {
        "a1/u1/l1:e1": { best: 80, attempts: 1 },
        "a1/u1/l1:e2": { best: 60, attempts: 2 },
        "a1/u1/l1:e3": { best: 40, attempts: 1 },
        "a1/u1/l10:e1": { best: 100, attempts: 1 },
      },
    };

    const stats = collectExerciseStats(state);

    expect(stats.get("a1/u1/l1")).toEqual({ attempted: 3, completed: 2 });
    expect(stats.get("a1/u1/l10")).toEqual({ attempted: 1, completed: 1 });
  });

  it("turns completed exercise counts into a clamped lesson percentage", () => {
    const stats = new Map([["a1/u1/l1", { attempted: 3, completed: 2 }]]);

    expect(lessonProgressFromStats(stats, "a1/u1/l1", 4)).toEqual({
      attempted: 3,
      completed: 2,
      percent: 50,
      started: true,
      complete: false,
    });
    expect(lessonProgressFromStats(stats, "a1/u1/l1", 2)).toEqual({
      attempted: 3,
      completed: 2,
      percent: 100,
      started: true,
      complete: true,
    });
    expect(lessonProgressFromStats(stats, "a1/u1/missing", 4)).toEqual({
      attempted: 0,
      completed: 0,
      percent: 0,
      started: false,
      complete: false,
    });
  });

  it("counts completed lessons in a unit", () => {
    const stats = new Map([
      ["a1/u1/l1", { attempted: 2, completed: 2 }],
      ["a1/u1/l2", { attempted: 1, completed: 0 }],
    ]);
    const lessons = [
      { id: "l1", status: "ready" as const, exerciseCount: 2 },
      { id: "l2", status: "ready" as const, exerciseCount: 2 },
      { id: "l3", status: "planned" as const, exerciseCount: 0 },
    ];

    expect(unitProgressFromStats(stats, "a1", "u1", lessons)).toEqual({
      completed: 1,
      total: 2,
      percent: 50,
    });
  });
});
