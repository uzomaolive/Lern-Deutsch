import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FeedbackBanner, findTranslations } from "./feedback";

describe("findTranslations", () => {
  it("matches whole words only, never substrings", () => {
    const entries = findTranslations("Der Lehrer liest das Buch.");
    const german = entries.map(([de]) => de);
    expect(german).not.toContain("er");
    expect(german).not.toContain("mal");
  });

  it("does not show mal for words that merely contain it", () => {
    const entries = findTranslations("Wir malen ein Bild.");
    expect(entries.map(([de]) => de)).not.toContain("mal");
  });

  it("shows mal with a context-aware gloss when it stands alone", () => {
    const entries = findTranslations("Ich mache mal Pause.");
    const mal = entries.find(([de]) => de === "mal");
    expect(mal).toEqual(["mal", "once, times; (particle) just"]);
  });

  it("glosses er in a way that fits sentences, not just dictionary entries", () => {
    const entries = findTranslations("Er kommt heute.");
    const er = entries.find(([de]) => de === "er");
    expect(er).toEqual(["er", "he, it (for masculine nouns)"]);
  });

  it("returns the breakdown in sentence order", () => {
    const entries = findTranslations("Heute lerne ich Deutsch.");
    const indices = entries.map(([de]) => de);
    expect(indices.indexOf("Heute") === 0 || indices.indexOf("heute") === 0).toBe(true);
  });
});

describe("FeedbackBanner", () => {
  it("shows both English and German explanations when provided", () => {
    render(
      <FeedbackBanner
        kind="wrong"
        correctText="Ich lerne heute Deutsch."
        explain="EN: The verb is in position 2 and the time expression comes before the object. DE: Das Verb steht an Position 2 und die Zeitangabe steht vor dem Objekt."
      />,
    );
    expect(screen.getByText(/Why it is wrong:/)).toBeInTheDocument();
    expect(screen.getByText(/The verb is in position 2/)).toBeInTheDocument();
    expect(screen.getByText(/Auf Deutsch:/)).toBeInTheDocument();
    expect(screen.getByText(/Das Verb steht an Position 2/)).toBeInTheDocument();
  });

  it("keeps the original single explanation display", () => {
    render(
      <FeedbackBanner
        kind="correct"
        correctText="der Morgen"
        explain="der Morgen is masculine."
      />,
    );
    expect(screen.getByText(/Why it is correct:/)).toBeInTheDocument();
    expect(screen.getByText(/der Morgen is masculine/)).toBeInTheDocument();
  });
});