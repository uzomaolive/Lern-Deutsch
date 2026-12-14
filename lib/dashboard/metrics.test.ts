import { describe, expect, it } from "vitest";
import { computeDashboardMetrics, type DashboardLevel } from "./metrics";
import { emptyState } from "@/lib/progress/store";
import { recordExercise, scheduleReview, toggleFavorite } from "@/lib/progress/reducer";
import { todayKey } from "@/lib/progress/streak";

const levels: DashboardLevel[] = [
  {
    id: "a1",
    title: "A1",
    units: [
      {
        id: "u1",
        title: "Unit 1",
        lessons: [
          { id: "l1", title: "L1", key: "a1/u1/l1", exerciseKeys: ["a1/u1/l1:e1"] },
          { id: "l2", title: "L2", key: "a1/u1/l2", exerciseKeys: ["a1/u1/l2:e1"] },
        ],
      },
    ],
  },
  {
    id: "a2",
    title: "A2",
    units: [
      {
        id: "u2",
        title: "Unit 2",
        lessons: [
          { id: "l3", title: "L3", key: "a2/u2/l3", exerciseKeys: ["a2/u2/l3:e1"] },
        ],
      },
    ],
  },
];

describe("dashboard metrics", () => {
  it("reports empty progress safely", () => {
    const metrics = computeDashboardMetrics(levels, emptyState(), todayKey());
    expect(metrics.levels.a1).toMatchObject({ total: 2, completed: 0, percent: 0 });
    expect(metrics.levels.a2.total).toBe(1);
    expect(metrics.weakestUnits).toEqual([]);
    expect(metrics.dailyPercent).toBe(0);
  });

  it("computes completion, weakest topics, daily activity and reviews", () => {
    const today = todayKey();
    let state = emptyState();
    state = recordExercise(state, "a1/u1/l1:e1", 100);
    state = recordExercise(state, "a1/u1/l2:e1", 40);
    state = recordExercise(state, "a2/u2/l3:e1", 80);
    state = recordExercise(state, "a1/quiz-arena/quiz-1:q1", 100);
    state = scheduleReview(state, "word:1", "good", today);
    state = toggleFavorite(state, "word:1");
    const metrics = computeDashboardMetrics(levels, { ...state, dailyGoal: 10 }, today);
    expect(metrics.levels.a1.completed).toBe(1);
    expect(metrics.levels.a1.percent).toBe(50);
    expect(metrics.lessonsCompleted).toBe(2);
    expect(metrics.weakestUnits[0]?.unitId).toBe("u1");
    expect(metrics.quizPerformance).toBe(100);
    expect(metrics.favoritesCount).toBe(1);
    expect(metrics.dailyPercent).toBeGreaterThan(0);
  });
});
