import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import type { LessonPart } from "@/lib/content/lesson-parts";
import { LessonSections } from "./LessonSections";

const parts: LessonPart[] = [
  {
    id: "part-1",
    title: "Teil 1: Nomen",
    titleEn: "Part 1: Nouns",
    summary: "What nouns are and how to spot them.",
    sections: [
      {
        id: "section-1",
        number: 1,
        heading: "Was ist ein Nomen?",
        headingEn: "What is a noun?",
        blocks: [{ type: "paragraph", text: "Ein Nomen benennt eine Person." }],
      },
      {
        id: "section-2",
        number: 2,
        heading: "Großschreibung",
        headingEn: "Capitalization",
        blocks: [{ type: "paragraph", text: "Nomen schreibt man groß." }],
      },
    ],
  },
  {
    id: "part-2",
    title: "Teil 2: Verben",
    titleEn: "Part 2: Verbs",
    summary: "What verbs do in a sentence.",
    sections: [
      {
        id: "section-3",
        number: 3,
        heading: "Was ist ein Verb?",
        headingEn: "What is a verb?",
        blocks: [{ type: "paragraph", text: "Ein Verb beschreibt eine Handlung." }],
      },
    ],
  },
];

describe("LessonSections", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("shows one sub-section at a time and moves to the next one", async () => {
    render(<LessonSections parts={parts} afterSections={{ href: "#exercises", label: "Exercises" }} />);

    expect(screen.getByText("Ein Nomen benennt eine Person.")).toBeInTheDocument();
    expect(
      screen.queryByText("Nomen schreibt man groß."),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Part 1 of 2")).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("button", { name: /Next sub-section: 2\./ }),
    );
    expect(screen.getByText("Nomen schreibt man groß.")).toBeInTheDocument();
    expect(
      screen.queryByText("Ein Nomen benennt eine Person."),
    ).not.toBeInTheDocument();
  });

  it("switches parts from the roadmap and links onward at the end", async () => {
    render(<LessonSections parts={parts} afterSections={{ href: "#exercises", label: "Exercises" }} />);

    await userEvent.click(screen.getByRole("button", { name: /Part 2 of 2/ }));
    expect(
      screen.getByText("Ein Verb beschreibt eine Handlung."),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Part 2 of 2/ })).toHaveAttribute(
      "aria-current",
      "step",
    );

    expect(
      screen.getByRole("link", { name: "Continue to Exercises" }),
    ).toHaveAttribute("href", "#exercises");
  });

  it("opens a section linked from the URL hash", () => {
    window.history.replaceState(null, "", "/lesson#section-3");
    render(<LessonSections parts={parts} />);
    expect(
      screen.getByText("Ein Verb beschreibt eine Handlung."),
    ).toBeInTheDocument();
  });
});
