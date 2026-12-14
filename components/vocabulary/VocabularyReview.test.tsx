import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { VocabularyReview } from "./VocabularyReview";
import { ProgressProvider } from "@/components/progress/ProgressProvider";
import type { CatalogueWord } from "@/lib/vocabulary/catalogue";

const words: CatalogueWord[] = [
  {
    key: "a1/u/l:der-tisch",
    de: "der Tisch",
    word: "Tisch",
    en: "the table",
    article: "der",
    plural: "die Tische",
    part: "noun m.",
    audio: true,
    example: "Der Tisch ist groß.",
    exampleEn: "The table is big.",
    tip: null,
    level: "a1",
    difficulty: "easy",
    unitId: "u",
    unitTitle: "Unit",
    lessonId: "l",
    lessonTitle: "Lesson",
    topic: "Unit",
  },
  {
    key: "a2/u2/l2:die-wohnung",
    de: "die Wohnung",
    word: "Wohnung",
    en: "the apartment",
    article: "die",
    plural: "die Wohnungen",
    part: "noun f.",
    audio: true,
    example: null,
    exampleEn: null,
    tip: null,
    level: "a2",
    difficulty: "medium",
    unitId: "u2",
    unitTitle: "Unit 2",
    lessonId: "l2",
    lessonTitle: "Lesson 2",
    topic: "Unit 2",
  },
];

describe("VocabularyReview", () => {
  beforeEach(() => localStorage.clear());

  it("shows word fields, saves a favourite, and schedules a review", async () => {
    render(
      <ProgressProvider>
        <VocabularyReview words={words} />
      </ProgressProvider>,
    );
    expect(await screen.findByRole("heading", { name: "Tisch" })).toBeInTheDocument();
    expect(screen.getByText("der")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /show translation/i }));
    expect(screen.getByText("the table")).toBeInTheDocument();
    expect(screen.getByText(/Plural:/)).toBeInTheDocument();
    expect(screen.getByText("Der Tisch ist groß.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /save favourite/i }));
    await userEvent.click(screen.getByRole("button", { name: "Good" }));
    expect(localStorage.getItem("lern-deutsch:progress:v1")).toContain("a1/u/l:der-tisch");
    expect(await screen.findByRole("heading", { name: "Wohnung" })).toBeInTheDocument();
  });
});
