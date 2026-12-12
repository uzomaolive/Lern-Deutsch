import { describe, expect, it } from "vitest";
import {
  countryFacts,
  cultureFacts,
  cultureQuiz,
  federalStates,
  germanSpeaking,
  languageFacts,
  neighbours,
} from "./culture";

describe("Germany and the German language", () => {
  it("lists the sixteen federal states with capitals", () => {
    expect(federalStates).toHaveLength(16);
    expect(federalStates.find((state) => state.state.startsWith("Bayern"))?.capital).toBe("München");
  });

  it("lists the nine neighbours", () => {
    expect(neighbours).toHaveLength(9);
    expect(neighbours.map((country) => country.country)).toContain("Denmark");
    expect(neighbours.map((country) => country.country)).toContain("Switzerland");
  });

  it("covers the country, language, and culture facts", () => {
    expect(countryFacts.some((fact) => fact.value === "Berlin")).toBe(true);
    expect(languageFacts.some((fact) => fact.label === "Grammatical cases")).toBe(true);
    expect(cultureFacts.some((fact) => fact.label === "Pfand")).toBe(true);
    expect(germanSpeaking).toContain("Austria");
  });

  it("keeps every quiz question valid", () => {
    expect(cultureQuiz).toHaveLength(20);
    for (const question of cultureQuiz) {
      expect(question.options.length, question.id).toBeGreaterThanOrEqual(2);
      expect(new Set(question.options).size, question.id).toBe(question.options.length);
      expect(question.correctIndex, question.id).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex, question.id).toBeLessThan(question.options.length);
      expect(question.explain.trim().length, question.id).toBeGreaterThan(0);
    }
  });
});
