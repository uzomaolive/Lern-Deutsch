import { describe, expect, it } from "vitest";
import { computeSkillProgress, readinessScore, skillOfExercise } from "./skills";
import { emptyState } from "@/lib/progress/store";
import type { Exercise } from "@/content/schema";

const exercise = (partial: Partial<Exercise> & Pick<Exercise, "id" | "title" | "type">): Exercise =>
  ({
    instruction: "Test",
    ...partial,
  }) as Exercise;

describe("skillOfExercise", () => {
  it("routes lesson ids for the dedicated drills", () => {
    expect(
      skillOfExercise("goethe-a1-sprechen-30-uebungen", exercise({ id: "h1", title: "Hören 1", type: "listening" })),
    ).toBe("sprechen");
    expect(
      skillOfExercise("goethe-a1-schreiben-30-uebungen", exercise({ id: "b1", title: "Sätze bauen 1", type: "word-order" })),
    ).toBe("schreiben");
    expect(
      skillOfExercise("goethe-a1-hoeren", exercise({ id: "h1", title: "Hören 1", type: "listening" })),
    ).toBe("hoeren");
  });

  it("routes exam paper exercises by title and type", () => {
    expect(
      skillOfExercise("goethe-a1-pruefung-01-alltag", exercise({ id: "l01", title: "Lesen, Aufgabe 1", type: "multiple-choice" })),
    ).toBe("lesen");
    expect(
      skillOfExercise("goethe-a1-pruefung-01-alltag", exercise({ id: "h01", title: "Hören, Aufgabe 1", type: "listening" })),
    ).toBe("hoeren");
    expect(
      skillOfExercise("goethe-a1-pruefung-01-alltag", exercise({ id: "s01", title: "Schreiben, Aufgabe 1", type: "fill-blank" })),
    ).toBe("schreiben");
    expect(
      skillOfExercise("goethe-a1-pruefung-01-alltag", exercise({ id: "sp01", title: "Sprechen, Teil 1", type: "word-order" })),
    ).toBe("sprechen");
  });

  it("routes A2 exam paper exercises the same way", () => {
    expect(
      skillOfExercise("goethe-a2-pruefung-01-alltag", exercise({ id: "l01", title: "Lesen, Aufgabe 1", type: "multiple-choice" })),
    ).toBe("lesen");
    expect(
      skillOfExercise("goethe-a2-pruefung-01-alltag", exercise({ id: "h01", title: "Hören, Aufgabe 1", type: "listening" })),
    ).toBe("hoeren");
    expect(
      skillOfExercise("goethe-a2-pruefung-01-alltag", exercise({ id: "w02", title: "Schreiben, Teil 2: Halbformeller Brief", type: "writing" })),
    ).toBe("schreiben");
    expect(
      skillOfExercise("goethe-a2-pruefung-01-alltag", exercise({ id: "sp04", title: "Sprechen, Teil 3: Gemeinsam planen", type: "word-order" })),
    ).toBe("sprechen");
  });
});

describe("computeSkillProgress", () => {
  it("counts completed exercises per skill", () => {
    const state = emptyState();
    state.exercises["paper:l01"] = { best: 100, attempts: 1 };
    state.exercises["paper:h01"] = { best: 60, attempts: 1 };
    state.exercises["paper:s01"] = { best: 40, attempts: 1 };

    const progress = computeSkillProgress(state, [
      {
        lessonId: "paper",
        exercises: [
          exercise({ id: "l01", title: "Lesen, Aufgabe 1", type: "multiple-choice" }),
          exercise({ id: "l02", title: "Lesen, Aufgabe 2", type: "multiple-choice" }),
          exercise({ id: "h01", title: "Hören, Aufgabe 1", type: "listening" }),
          exercise({ id: "s01", title: "Schreiben, Aufgabe 1", type: "fill-blank" }),
        ],
      },
    ]);

    expect(progress.lesen).toEqual({ done: 1, total: 2, percent: 50 });
    expect(progress.hoeren).toEqual({ done: 1, total: 1, percent: 100 });
    expect(progress.schreiben).toEqual({ done: 0, total: 1, percent: 0 });
  });

  it("scores readiness as the average of the four skills", () => {
    const readiness = readinessScore({
      lesen: { done: 0, total: 10, percent: 80 },
      hoeren: { done: 0, total: 10, percent: 60 },
      schreiben: { done: 0, total: 10, percent: 40 },
      sprechen: { done: 0, total: 10, percent: 20 },
    });
    expect(readiness).toBe(50);
  });
});
