import { describe, expect, it } from "vitest";
import { repository } from "@/content";
import { englishFor, hasTranslation } from "./headings";

describe("heading translations", () => {
  it("covers every A1 lesson title and section heading", () => {
    const a1 = repository.getLevel("a1")!;
    for (const unit of a1.units) {
      expect(hasTranslation(unit.title), unit.title).toBe(true);
      for (const lesson of unit.lessons) {
        expect(hasTranslation(lesson.title), lesson.title).toBe(true);
        for (const section of lesson.sections) {
          expect(hasTranslation(section.heading), section.heading).toBe(true);
        }
      }
    }
  });

  it("returns the English gloss for the noun-types heading", () => {
    expect(englishFor("Die Nomenarten: alle Typen")).toBe("The noun types: all types");
  });

  it("keeps grammar terms readable", () => {
    expect(englishFor("Du oder Sie?")).toBe("du or Sie?");
    expect(englishFor("Der bestimmte Artikel: der, die, das")).toBe(
      "The definite article: der, die, das",
    );
    expect(englishFor("Wissen, kennen, werden")).toBe(
      "wissen, kennen, werden: to know and to become",
    );
  });

  it("does not duplicate already English text", () => {
    expect(englishFor("A1 Quiz Arena")).toBeNull();
  });
});
