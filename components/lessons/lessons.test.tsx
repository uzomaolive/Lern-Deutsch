import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContentBlocks } from "./blocks";
import { LessonVocabulary } from "./LessonVocabulary";
import { resolveLessonVocabulary } from "@/lib/content/vocabulary";
import type { ContentBlock, VocabItem } from "@/content/schema";

describe("ContentBlocks", () => {
  it("renders paragraphs, examples, tips, and tables", () => {
    const blocks: ContentBlock[] = [
      { type: "paragraph", text: "Ein Absatz." },
      { type: "example", de: "Guten Morgen", en: "Good morning" },
      { type: "tip", text: "Denke daran." },
      {
        type: "table",
        caption: "sein",
        head: ["ich", "du"],
        rows: [["bin", "bist"]],
      },
    ];
    render(<ContentBlocks blocks={blocks} />);
    expect(screen.getByText("Ein Absatz.")).toBeInTheDocument();
    expect(screen.getByText("Guten Morgen")).toBeInTheDocument();
    expect(screen.getByText("Good morning")).toBeInTheDocument();
    expect(screen.getByText("Denke daran.")).toBeInTheDocument();
    expect(screen.getByText("sein", { selector: "caption" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "ich" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "bin" })).toBeInTheDocument();
  });

  it("renders a speaker button per row when rowSpeak is set", () => {
    const blocks: ContentBlock[] = [
      {
        type: "table",
        head: ["Letter", "Name"],
        rows: [["A a", "ah"]],
        rowSpeak: ["ah"],
      },
    ];
    render(<ContentBlocks blocks={blocks} />);
    expect(screen.getByRole("button", { name: "Hear ah" })).toBeInTheDocument();
  });

  it("hides full-sentence translations when requested and labels language", () => {
    render(
      <ContentBlocks
        showTranslations={false}
        blocks={[
          {
            type: "example",
            de: "Guten Morgen.",
            en: "Good morning.",
          },
        ]}
      />,
    );

    expect(screen.getByText("Guten Morgen.")).toHaveAttribute("lang", "de");
    expect(screen.queryByText("Good morning.")).not.toBeInTheDocument();
  });

  it("exposes horizontal tables as named keyboard-scrollable regions", () => {
    render(
      <ContentBlocks
        blocks={[
          {
            type: "table",
            caption: "sein",
            head: ["ich"],
            rows: [["bin"]],
          },
        ]}
      />,
    );

    const region = screen.getByRole("region", { name: "sein table" });
    expect(region).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("cell", { name: "bin" })).toBeInTheDocument();
  });

  it("renders an interactive country explorer", async () => {
    const blocks: ContentBlock[] = [
      {
        type: "country-explorer",
        items: [
          {
            country: "die Schweiz",
            article: "die",
            gender: "feminine",
            from: "aus der Schweiz",
            location: "in der Schweiz",
            to: "in die Schweiz",
            languages: "Deutsch, Französisch, Italienisch, Rätoromanisch",
            masculine: "der Schweizer",
            feminine: "die Schweizerin",
          },
          {
            country: "die USA",
            article: "die",
            gender: "plural",
            from: "aus den USA",
            location: "in den USA",
            to: "in die USA",
            languages: "Englisch und viele weitere Sprachen",
            masculine: "der Amerikaner",
            feminine: "die Amerikanerin",
          },
        ],
      },
    ];
    render(<ContentBlocks blocks={blocks} />);

    expect(screen.getByText("aus der Schweiz")).toBeInTheDocument();
    expect(screen.getByText("in die Schweiz")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "die USA" }));
    expect(screen.getByText("aus den USA")).toBeInTheDocument();
    expect(screen.getByText("die Amerikanerin")).toBeInTheDocument();
  });
});

describe("LessonVocabulary", () => {
  const rawItems: VocabItem[] = [
    {
      id: "gruss",
      de: "der Gruß",
      en: "the greeting",
      part: "noun m.",
      plural: "die Grüße",
      tip: "stress on the first syllable",
    },
    {
      id: "wie-geht-es-dir",
      de: "Wie geht es dir?",
      en: "How are you?",
      part: "phrase",
      phrase: true,
    },
    {
      id: "moin",
      de: "Moin!",
      en: "Hello! (northern Germany)",
      part: "interjection",
      phrase: true,
    },
  ];
  const resolved = resolveLessonVocabulary(rawItems, {
    gruss: {
      importance: "essential",
      example: "Ein freundlicher Gruß.",
      exampleEn: "A friendly greeting.",
      pronunciation: "dair groos",
    },
    "wie-geht-es-dir": { importance: "useful" },
    moin: { importance: "additional" },
  });

  it("renders vocabulary cards with audio, grammar details, example, and translation", () => {
    render(<LessonVocabulary items={resolved} />);

    expect(screen.getByText("der Gruß")).toBeInTheDocument();
    expect(screen.getByText("the greeting")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Hear der Gruß" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Article: der")).toBeInTheDocument();
    expect(screen.getByText("Gender: Masculine")).toBeInTheDocument();
    expect(screen.getByText("Plural: die Grüße")).toBeInTheDocument();
    expect(screen.getByText("Ein freundlicher Gruß.")).toBeInTheDocument();
    expect(screen.getByText("A friendly greeting.")).toBeInTheDocument();
    expect(screen.getByText("dair groos")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Hear Ein freundlicher Gruß." }),
    ).toBeInTheDocument();
  });

  it("separates essential, useful, and additional vocabulary and searches all tiers", async () => {
    render(<LessonVocabulary items={resolved} />);

    expect(
      screen.getByRole("heading", { name: /Essential/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Useful/ })).toBeInTheDocument();
    const additionalDetails = screen
      .getByText(/Additional vocabulary/)
      .closest("details");
    expect(additionalDetails).not.toHaveAttribute("open");

    const search = screen.getByRole("searchbox", {
      name: "Search vocabulary",
    });
    await userEvent.type(search, "Moin");
    expect(screen.getByText("Moin!")).toBeInTheDocument();
    expect(screen.queryByText("der Gruß")).not.toBeInTheDocument();
    expect(screen.getByText("1 of 3 words")).toBeInTheDocument();
    expect(
      screen.queryByText(/Additional vocabulary/),
    ).not.toBeInTheDocument();
  });

  it("can hide English answers and shows an empty search state", async () => {
    render(<LessonVocabulary items={resolved} />);

    await userEvent.click(screen.getByRole("button", { name: "Hide English" }));
    expect(screen.queryByText("the greeting")).not.toBeInTheDocument();
    expect(screen.queryByText("A friendly greeting.")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Show English" }),
    ).toHaveAttribute("aria-pressed", "false");

    await userEvent.type(
      screen.getByRole("searchbox", { name: "Search vocabulary" }),
      "xyz",
    );
    expect(screen.getByText(/No words match/)).toBeInTheDocument();
  });
});