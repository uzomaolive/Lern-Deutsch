import { describe, expect, it } from "vitest";
import {
  didYouKnowFacts,
  factCategories,
  factCategoryLabels,
} from "./facts";

describe("Did you know facts", () => {
  it("has at least twenty facts across all categories", () => {
    expect(didYouKnowFacts.length).toBeGreaterThanOrEqual(20);
    for (const category of factCategories) {
      expect(factCategoryLabels[category].trim().length).toBeGreaterThan(0);
      expect(didYouKnowFacts.some((fact) => fact.category === category)).toBe(true);
    }
  });

  it("keeps ids unique, kebab-case, and bilingual", () => {
    const ids = didYouKnowFacts.map((fact) => fact.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const fact of didYouKnowFacts) {
      expect(fact.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(fact.title.trim().length).toBeGreaterThan(0);
      expect(fact.bodyEn.trim().length).toBeGreaterThan(20);
      expect(fact.bodyDe.trim().length).toBeGreaterThan(20);
      if (fact.exampleDe) expect(fact.exampleDe.trim().length).toBeGreaterThan(0);
      if (fact.exampleEn) expect(fact.exampleEn.trim().length).toBeGreaterThan(0);
    }
  });

  it("does not contain em or en dashes", () => {
    expect(JSON.stringify(didYouKnowFacts)).not.toMatch(/[–—]/);
  });
});
