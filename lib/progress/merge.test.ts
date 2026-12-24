import { describe, expect, it } from "vitest";
import { mergeProgressStates } from "./merge";
import { emptyState, type ProgressState } from "./store";

function state(overrides: Partial<ProgressState> = {}): ProgressState {
  return { ...emptyState(), ...overrides };
}

describe("mergeProgressStates", () => {
  it("keeps the best exercise result and combines different exercises", () => {
    const local = state({
      exercises: {
        "lesson:a": { best: 80, attempts: 2, answer: { index: 0 } },
        "lesson:b": { best: 100, attempts: 1 },
      },
    });
    const remote = state({
      exercises: {
        "lesson:a": { best: 100, attempts: 1, answer: { index: 2 } },
        "lesson:c": { best: 50, attempts: 3 },
      },
    });

    const merged = mergeProgressStates(local, remote);
    expect(merged.exercises["lesson:a"]).toEqual({
      best: 100,
      attempts: 2,
      answer: { index: 2 },
    });
    expect(merged.exercises["lesson:b"]).toEqual({ best: 100, attempts: 1 });
    expect(merged.exercises["lesson:c"]).toEqual({ best: 50, attempts: 3 });
  });

  it("combines vocabulary, favourites, difficult words, and flashcards", () => {
    const merged = mergeProgressStates(
      state({
        vocab: { card: { correct: 2, known: false } },
        seenFlashcards: ["card"],
        favorites: ["wort:b", "wort:a"],
        difficult: ["wort:c"],
      }),
      state({
        vocab: { card: { correct: 4, known: true }, other: { correct: 1, known: false } },
        seenFlashcards: ["other"],
        favorites: ["wort:a", "wort:d"],
        difficult: ["wort:e"],
      }),
    );

    expect(merged.vocab).toEqual({
      card: { correct: 4, known: true },
      other: { correct: 1, known: false },
    });
    expect(merged.seenFlashcards).toEqual(["card", "other"]);
    expect(merged.favorites).toEqual(["wort:a", "wort:b", "wort:d"]);
    expect(merged.difficult).toEqual(["wort:c", "wort:e"]);
  });

  it("keeps later streak data and does not double-count daily activity", () => {
    const merged = mergeProgressStates(
      state({
        lastActiveDay: "2026-12-20",
        streak: 4,
        dailyActivity: {
          "2026-12-20": { exercises: 3, reviews: 1 },
          "2026-12-19": { exercises: 2, reviews: 0 },
        },
      }),
      state({
        lastActiveDay: "2026-12-21",
        streak: 5,
        dailyActivity: {
          "2026-12-21": { exercises: 1, reviews: 2 },
          "2026-12-20": { exercises: 5, reviews: 0 },
        },
      }),
    );

    expect(merged.lastActiveDay).toBe("2026-12-21");
    expect(merged.streak).toBe(5);
    expect(merged.dailyActivity).toEqual({
      "2026-12-19": { exercises: 2, reviews: 0 },
      "2026-12-20": { exercises: 5, reviews: 1 },
      "2026-12-21": { exercises: 1, reviews: 2 },
    });
  });

  it("chooses the more recent review schedule", () => {
    const merged = mergeProgressStates(
      state({
        review: {
          old: { correct: 1, wrong: 0, lastReviewed: "2026-12-01", due: "2026-12-03", intervalDays: 2 },
          newer: { correct: 2, wrong: 0, lastReviewed: "2026-12-05", due: "2026-12-10", intervalDays: 5 },
        },
      }),
      state({
        review: {
          old: { correct: 4, wrong: 1, lastReviewed: "2026-12-10", due: "2026-12-20", intervalDays: 10 },
          newer: { correct: 1, wrong: 0, lastReviewed: "2026-12-04", due: "2026-12-07", intervalDays: 3 },
        },
      }),
    );

    expect(merged.review.old.lastReviewed).toBe("2026-12-10");
    expect(merged.review.old.intervalDays).toBe(10);
    expect(merged.review.newer.lastReviewed).toBe("2026-12-05");
    expect(merged.review.newer.intervalDays).toBe(5);
  });

  it("uses the preferred side for note conflicts and non-default goals", () => {
    const local = state({
      notes: { shared: "local note", localOnly: "keep" },
      dailyGoal: 10,
      placementLevel: "a1",
    });
    const remote = state({
      notes: { shared: "remote note", remoteOnly: "keep" },
      dailyGoal: 20,
      placementLevel: "a2",
    });

    const mergedRemote = mergeProgressStates(local, remote, "remote");
    expect(mergedRemote.notes).toEqual({
      shared: "remote note",
      localOnly: "keep",
      remoteOnly: "keep",
    });
    expect(mergedRemote.dailyGoal).toBe(20);
    expect(mergedRemote.placementLevel).toBe("a2");

    const mergedLocal = mergeProgressStates(
      state({ notes: { shared: "local note" }, dailyGoal: 25 }),
      state({ notes: { shared: "remote note" }, dailyGoal: 20 }),
      "local",
    );
    expect(mergedLocal.notes.shared).toBe("local note");
    expect(mergedLocal.dailyGoal).toBe(25);
  });
});
