import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { ProgressProvider } from "@/components/progress/ProgressProvider";
import type { Exercise } from "@/content/schema";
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
        blocks: [
          { type: "paragraph", text: "Ein Nomen benennt eine Person." },
          {
            type: "example",
            de: "Das ist ein Nomen.",
            en: "That is a noun.",
          },
        ],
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
    render(<LessonSections parts={parts} grouped afterSections={{ href: "#exercises", label: "Exercises" }} />);

    expect(screen.getByText("Ein Nomen benennt eine Person.")).toBeInTheDocument();
    expect(
      screen.queryByText("Nomen schreibt man groß."),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Part 1 of 2")).toBeInTheDocument();
    expect(
      screen.getByRole("progressbar", { name: "Lesson section progress" }),
    ).toHaveAttribute("aria-valuenow", "33");

    await userEvent.click(
      screen.getByRole("button", { name: /Next sub-section: 2\./ }),
    );
    expect(screen.getByText("Nomen schreibt man groß.")).toBeInTheDocument();
    expect(
      screen.queryByText("Ein Nomen benennt eine Person."),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("progressbar", { name: "Lesson section progress" }),
    ).toHaveAttribute("aria-valuenow", "67");
  });

  it("switches parts from the roadmap and links onward at the end", async () => {
    render(<LessonSections parts={parts} grouped afterSections={{ href: "#exercises", label: "Exercises" }} />);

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
    render(<LessonSections parts={parts} grouped />);
    expect(
      screen.getByText("Ein Verb beschreibt eine Handlung."),
    ).toBeInTheDocument();
  });

  it("supports full lesson view, translation visibility, and reading size", async () => {
    const { container } = render(
      <LessonSections parts={parts} grouped afterSections={{ href: "#exercises", label: "Exercises" }} />,
    );

    const translationToggle = screen.getByRole("button", {
      name: "Show English translations",
    });
    expect(translationToggle).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("That is a noun.")).toBeInTheDocument();

    await userEvent.click(translationToggle);
    expect(translationToggle).toHaveAttribute("aria-pressed", "false");
    expect(screen.queryByText("That is a noun.")).not.toBeInTheDocument();

    const largeText = screen.getByRole("button", { name: "Large text size" });
    await userEvent.click(largeText);
    expect(largeText).toHaveAttribute("aria-pressed", "true");
    expect(container.querySelector('[data-text-size="lg"]')).not.toBeNull();

    const fullView = screen.getByRole("button", { name: "Full lesson" });
    await userEvent.click(fullView);
    expect(fullView).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Nomen schreibt man groß.")).toBeInTheDocument();
    expect(
      screen.getByText("Ein Verb beschreibt eine Handlung."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Next sub-section/ }),
    ).not.toBeInTheDocument();
    expect(container.querySelector('[data-text-size="lg"]')).not.toBeNull();
  });

  it("resumes the last viewed section for a lesson", async () => {
    localStorage.clear();
    window.history.replaceState(null, "", "/");
    const { unmount } = render(
      <ProgressProvider>
        <LessonSections parts={parts} grouped lessonKey="a1/u1/resume" />
      </ProgressProvider>,
    );
    await userEvent.click(
      screen.getByRole("button", { name: /Next sub-section: 2\./ }),
    );
    expect(screen.getByText("Nomen schreibt man groß.")).toBeInTheDocument();
    unmount();

    render(
      <ProgressProvider>
        <LessonSections parts={parts} grouped lessonKey="a1/u1/resume" />
      </ProgressProvider>,
    );
    expect(
      await screen.findByText("Nomen schreibt man groß."),
    ).toBeInTheDocument();
  });

  it("opens the section outline and moves focus to the chosen heading", async () => {
    render(<LessonSections parts={parts} grouped />);

    const outlineToggle = screen.getByRole("button", {
      name: /Lesson contents/,
    });
    expect(outlineToggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(outlineToggle);
    expect(outlineToggle).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(
      screen.getByRole("button", { name: "Section 2: Großschreibung" }),
    );
    expect(screen.getByText("Nomen schreibt man groß.")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /Großschreibung/ }),
    ).toHaveFocus();
  });

  it("hides the part roadmap for ungrouped lessons", () => {
    render(<LessonSections parts={[parts[0]]} />);

    expect(
      screen.queryByRole("navigation", { name: "Lesson parts" }),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Ein Nomen benennt eine Person.")).toBeInTheDocument();
  });

  it("places practice at the end of the part in guided and full views", async () => {
    localStorage.clear();
    const exercises: Exercise[] = [
      {
        id: "p1",
        type: "multiple-choice",
        title: "Practice one",
        instruction: "Pick one.",
        prompt: "Prompt one",
        options: ["A", "B"],
        correctIndex: 0,
      },
      {
        id: "p2",
        type: "multiple-choice",
        title: "Practice two",
        instruction: "Pick one.",
        prompt: "Prompt two",
        options: ["A", "B"],
        correctIndex: 0,
      },
    ];
    const practice = {
      levelId: "a1" as const,
      unitId: "u1",
      lessonId: "l1",
      lessonStatus: "ready" as const,
      nextLesson: null,
      completionKeys: ["a1/u1/l1:p1", "a1/u1/l1:p2"],
      groups: [{ partIndex: 0, exercises }],
    };

    render(
      <ProgressProvider>
        <LessonSections
          parts={parts}
          grouped
          lessonKey="a1/u1/l1"
          practice={practice}
        />
      </ProgressProvider>,
    );

    expect(screen.queryByText("Part 1 practice")).not.toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("button", { name: /Next sub-section: 2\./ }),
    );
    expect(screen.getByText("Part 1 practice")).toBeInTheDocument();
    expect(screen.getByText("Practice one")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "One at a time" }),
    ).toHaveAttribute("aria-pressed", "true");

    await userEvent.click(screen.getByRole("button", { name: "Full lesson" }));
    expect(screen.getByText("Nomen schreibt man groß.")).toBeInTheDocument();
    expect(screen.getByText("Part 1 practice")).toBeInTheDocument();
    expect(screen.getByText("Practice one")).toBeInTheDocument();
  });
});
