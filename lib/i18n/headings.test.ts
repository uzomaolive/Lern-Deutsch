import { describe, expect, it } from "vitest";
import { repository } from "@/content";
import { englishFor, hasTranslation } from "./headings";

describe("heading translations", () => {
  it("covers every ready lesson title and section heading", () => {
    for (const level of ["a1", "a2"] as const) {
      const data = repository.getLevel(level)!;
      for (const unit of data.units) {
        if (!unit.lessons.some((lesson) => lesson.status === "ready")) continue;
        expect(hasTranslation(unit.title), unit.title).toBe(true);
        for (const lesson of unit.lessons) {
          if (lesson.status !== "ready") continue;
          expect(hasTranslation(lesson.title), lesson.title).toBe(true);
          for (const section of lesson.sections) {
            expect(hasTranslation(section.heading), section.heading).toBe(true);
          }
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

  it("glosses A2 headings too", () => {
    expect(englishFor("weil oder denn?")).toBe("weil or denn?");
    expect(englishFor("Feste im Jahreslauf")).toBe("Celebrations through the year");
  });
});
