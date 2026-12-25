import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContentBlocks } from "./blocks";
import { VocabTable } from "./VocabTable";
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

describe("VocabTable", () => {
  it("lists vocab with German, English, part, and plural", () => {
    const items: VocabItem[] = [
      {
        id: "familie",
        de: "die Familie",
        en: "the family",
        part: "noun f.",
        plural: "die Familien",
        tip: "stress on the first syllable",
      },
      { id: "hallo", de: "Hallo", en: "hello", part: "interjection", phrase: true },
    ];
    render(<VocabTable items={items} />);
    expect(screen.getByText("die Familie")).toBeInTheDocument();
    expect(screen.getByText("the family")).toBeInTheDocument();
    expect(screen.getByText("noun f.")).toBeInTheDocument();
    expect(screen.getByText("die Familien")).toBeInTheDocument();
    expect(screen.getByText("Hallo")).toBeInTheDocument();
    expect(screen.getByText("hello")).toBeInTheDocument();
  });

  it("groups vocabulary by category when groups are provided", () => {
    const items: VocabItem[] = [
      {
        id: "deutschland",
        de: "Deutschland",
        en: "Germany",
        part: "country",
      },
      {
        id: "deutsch",
        de: "Deutsch",
        en: "German (language)",
        part: "language",
      },
      {
        id: "extra",
        de: "die Welt",
        en: "the world",
        part: "noun",
      },
    ];
    render(
      <VocabTable
        items={items}
        groups={[
          { title: "Countries", parts: ["country"] },
          { title: "Languages", parts: ["language"] },
        ]}
      />,
    );
    expect(screen.getByRole("heading", { name: /Countries/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Languages/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /More words/ })).toBeInTheDocument();
    expect(screen.getByText("die Welt")).toBeInTheDocument();
  });

  it("filters vocabulary and can hide English answers", async () => {
    const items: VocabItem[] = [
      {
        id: "familie",
        de: "die Familie",
        en: "the family",
        part: "noun f.",
        plural: "die Familien",
      },
      {
        id: "hallo",
        de: "Hallo",
        en: "hello",
        part: "interjection",
        phrase: true,
      },
    ];
    render(<VocabTable items={items} />);

    const search = screen.getByRole("searchbox", {
      name: "Search vocabulary",
    });
    await userEvent.type(search, "Familie");
    expect(screen.getByText("die Familie")).toBeInTheDocument();
    expect(screen.queryByText("Hallo")).not.toBeInTheDocument();
    expect(screen.getByText("1 of 2 words")).toBeInTheDocument();

    await userEvent.clear(search);
    await userEvent.click(screen.getByRole("button", { name: "Hide English" }));
    expect(screen.queryByText("the family")).not.toBeInTheDocument();
    expect(screen.queryByText("hello")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Show English" }),
    ).toHaveAttribute("aria-pressed", "false");

    await userEvent.type(search, "xyz");
    expect(screen.getByText(/No words match/)).toBeInTheDocument();
  });
});