import { describe, expect, it } from "vitest";
import { getVocabularyCatalogue } from "./catalogue";
import { buildReviewQueue, vocabularyStats } from "./review-queue";
import { emptyState } from "@/lib/progress/store";
import { scheduleReview, toggleFavorite } from "@/lib/progress/reducer";

describe("vocabulary catalogue", () => {
  it("collects A1 and A2 words with articles, plurals, and examples", () => {
    const words = getVocabularyCatalogue();
    expect(words.length).toBeGreaterThan(500);
    expect(words.some((word) => word.level === "a1")).toBe(true);
    expect(words.some((word) => word.level === "a2")).toBe(true);
    expect(words.some((word) => word.article === "die" && word.plural)).toBe(true);
    expect(words.filter((word) => word.example).length).toBeGreaterThan(1400);
    expect(words.filter((word) => word.example && word.exampleEn).length).toBeGreaterThan(650);
  });

  it("keeps keys unique and difficulty labels valid", () => {
    const words = getVocabularyCatalogue();
    expect(new Set(words.map((word) => word.key)).size).toBe(words.length);
    for (const word of words) {
      expect(word.de.trim().length).toBeGreaterThan(0);
      expect(word.en.trim().length).toBeGreaterThan(0);
      expect(["easy", "medium"]).toContain(word.difficulty);
    }
  });

  it("builds due, favourite, difficult, and level queues", () => {
    const words = getVocabularyCatalogue();
    const first = words[0];
    const day = "2026-12-14";
    let state = emptyState();
    expect(buildReviewQueue(words, state, "due", day).length).toBe(words.length);
    state = toggleFavorite(state, first.key);
    expect(buildReviewQueue(words, state, "favorites", day).map((w) => w.key)).toEqual([
      first.key,
    ]);
    state = scheduleReview(state, first.key, "easy", day);
    expect(buildReviewQueue(words, state, "due", day).some((w) => w.key === first.key)).toBe(
      false,
    );
    const stats = vocabularyStats(words, state, day);
    expect(stats.favorites).toBe(1);
    expect(stats.due).toBe(words.length - 1);
  });
});
