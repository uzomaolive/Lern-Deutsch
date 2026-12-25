import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ProgressProvider } from "@/components/progress/ProgressProvider";
import { STORAGE_KEY } from "@/lib/progress/store";
import { recordLessonSectionVisit } from "@/lib/lessons/section-visits";
import { LessonSummary } from "./LessonSummary";

const exerciseItems = [
  {
    key: "a1/u1/l1:e1",
    title: "Greeting",
    type: "multiple-choice" as const,
  },
  {
    key: "a1/u1/l1:e2",
    title: "Farewell",
    type: "fill-blank" as const,
  },
];

const nextLesson = {
  href: "/l/a1/u1/l2",
  title: "Next lesson title",
};

function seedProgress(data: Record<string, unknown>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ exercises: {}, ...data }));
}

describe("LessonSummary", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows partial progress, weak areas, and keeps the lesson in progress after viewing sections", async () => {
    recordLessonSectionVisit("a1/u1/l1", "section-1");
    recordLessonSectionVisit("a1/u1/l1", "section-2");
    seedProgress({
      exercises: {
        "a1/u1/l1:e1": { best: 100, attempts: 1 },
        "a1/u1/l1:e2": { best: 40, attempts: 2 },
      },
      vocab: {
        "flash:0": { correct: 3, known: true },
        "flash:1": { correct: 1, known: false },
      },
      seenFlashcards: ["flash:0", "flash:1"],
    });

    render(
      <ProgressProvider>
        <LessonSummary
          lessonKey="a1/u1/l1"
          totalSections={3}
          exerciseItems={exerciseItems}
          flashcardKeys={["flash:0", "flash:1"]}
          nextLesson={nextLesson}
        />
      </ProgressProvider>,
    );

    expect(
      await screen.findByText("Your progress so far"),
    ).toBeInTheDocument();
    expect(screen.getByText("In progress")).toBeInTheDocument();
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    expect(screen.getByText("Farewell")).toBeInTheDocument();
    expect(screen.getByText("40%")).toBeInTheDocument();
    expect(screen.getAllByText("1 / 2")).toHaveLength(2);
    expect(
      screen.getByRole("link", { name: /Review due vocabulary/ }),
    ).toHaveAttribute("href", "/review");
    expect(
      screen.queryByText(/Next lesson recommendation/),
    ).not.toBeInTheDocument();
  });

  it("shows completion and next lesson recommendation only after all exercises are complete", async () => {
    recordLessonSectionVisit("a1/u1/l1", "section-1");
    seedProgress({
      exercises: {
        "a1/u1/l1:e1": { best: 100, attempts: 1 },
        "a1/u1/l1:e2": { best: 80, attempts: 1 },
      },
    });

    render(
      <ProgressProvider>
        <LessonSummary
          lessonKey="a1/u1/l1"
          totalSections={1}
          exerciseItems={exerciseItems}
          flashcardKeys={[]}
          nextLesson={nextLesson}
        />
      </ProgressProvider>,
    );

    expect(
      await screen.findByText("You completed this lesson"),
    ).toBeInTheDocument();
    expect(screen.getByText("Lesson complete")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Continue to Next lesson title/ }),
    ).toHaveAttribute("href", "/l/a1/u1/l2");
  });
});
