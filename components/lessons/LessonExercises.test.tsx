import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { ProgressProvider } from "@/components/progress/ProgressProvider";
import { LessonExercises } from "./LessonExercises";
import { STORAGE_KEY } from "@/lib/progress/store";
import type { Exercise } from "@/content/schema";

const exercises: Exercise[] = [
  {
    id: "mc-gruessen",
    type: "multiple-choice",
    title: "Der richtige Gruß",
    instruction: "Pick the morning greeting.",
    prompt: "It is 9 a.m.",
    options: ["Guten Abend!", "Guten Morgen!", "Gute Nacht!"],
    correctIndex: 1,
  },
  {
    id: "flashcard-gruesse",
    type: "flashcard",
    title: "Grußkarten",
    instruction: "Drill the greetings.",
    items: [
      { front: "Guten Morgen", back: "good morning", frontAudio: true },
      { front: "Tschüss", back: "bye", frontAudio: true },
    ],
  },
];

function renderLesson() {
  render(
    <ProgressProvider>
      <LessonExercises
        levelId="a1"
        unitId="kennenlernen"
        lessonId="hallo-und-guten-tag"
        exercises={exercises}
        nextLesson={{ href: "/l/a1/kennenlernen/alphabet-und-aussprache", title: "Alphabet und Aussprache" }}
        lessonStatus="ready"
      />
    </ProgressProvider>,
  );
}

describe("LessonExercises with ProgressProvider", () => {
  beforeEach(() => localStorage.clear());

  it("persists scores to localStorage and shows stars", async () => {
    renderLesson();
    await userEvent.click(screen.getByRole("button", { name: "Guten Morgen!" }));

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    expect(
      saved.exercises["a1/kennenlernen/hallo-und-guten-tag:mc-gruessen"],
    ).toEqual({ best: 100, attempts: 1, answer: { index: 1 } });

    expect(screen.getByLabelText("3 of 3 stars")).toBeInTheDocument();
  });

  it("restores the saved answer on remount", async () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        exercises: {
          "a1/kennenlernen/hallo-und-guten-tag:mc-gruessen": {
            best: 100,
            attempts: 1,
            answer: { index: 1 },
          },
        },
        vocab: {},
        lastActiveDay: null,
        streak: 0,
        seenFlashcards: [],
      }),
    );
    renderLesson();
    expect(screen.getByText(/Stark|Sehr gut|Richtig|Prima/)).toBeInTheDocument();
    const morning = screen.getByRole("button", { name: "Guten Morgen!" });
    expect(morning).toBeDisabled();
  });

  it("shows the completion banner and next-lesson link when all exercises are done", async () => {
    renderLesson();

    await userEvent.click(screen.getByRole("button", { name: "Guten Morgen!" }));

    await userEvent.click(screen.getByRole("button", { name: "Show answer" }));
    await userEvent.click(screen.getByRole("button", { name: "I knew it" }));
    await userEvent.click(screen.getByRole("button", { name: "Show answer" }));
    await userEvent.click(screen.getByRole("button", { name: "I knew it" }));

    expect(screen.getByText(/Lesson complete!/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Next lesson: Alphabet und Aussprache" }),
    ).toHaveAttribute("href", "/l/a1/kennenlernen/alphabet-und-aussprache");
  });

  it("supports one-at-a-time focus mode with exercise navigation", async () => {
    renderLesson();

    const focusToggle = screen.getByRole("button", { name: "One at a time" });
    await userEvent.click(focusToggle);
    expect(focusToggle).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Der richtige Gruß")).toBeInTheDocument();
    expect(screen.queryByText("Grußkarten")).not.toBeInTheDocument();
    expect(
      screen.getByText("Showing exercise 1 of 2: Der richtige Gruß"),
    ).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("button", { name: "Next exercise" }),
    );
    expect(screen.getByText("Grußkarten")).toBeInTheDocument();
    expect(screen.queryByText("Der richtige Gruß")).not.toBeInTheDocument();
    expect(screen.getByText("Exercise 2")).toBeInTheDocument();
    expect(
      screen.getByText("Showing exercise 2 of 2: Grußkarten"),
    ).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("button", { name: "Previous exercise" }),
    );
    expect(screen.getByText("Der richtige Gruß")).toBeInTheDocument();
  });

  it("resets focus mode to the first exercise when changing practice sets", async () => {
    const many: Exercise[] = Array.from({ length: 10 }, (_, index) => ({
      id: `mc-${index + 1}`,
      type: "multiple-choice",
      title: `Frage ${index + 1}`,
      instruction: "Pick one answer.",
      prompt: `Prompt ${index + 1}`,
      options: ["A", "B"],
      correctIndex: 0,
    }));
    render(
      <ProgressProvider>
        <LessonExercises
          levelId="a1"
          unitId="kennenlernen"
          lessonId="hallo-und-guten-tag"
          exercises={many}
          nextLesson={null}
          lessonStatus="ready"
        />
      </ProgressProvider>,
    );

    await userEvent.click(screen.getByRole("button", { name: "One at a time" }));
    await userEvent.click(
      screen.getByRole("button", { name: "Next exercise" }),
    );
    expect(screen.getByText("Frage 2")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Next set" }));
    expect(screen.getByText("Practice set 2 of 2")).toBeInTheDocument();
    expect(screen.getByText("Frage 9")).toBeInTheDocument();
    expect(screen.queryByText("Frage 10")).not.toBeInTheDocument();
    expect(
      screen.getByText("Showing exercise 9 of 10: Frage 9"),
    ).toBeInTheDocument();
  });

  it("records flashcard mastery per card", async () => {
    renderLesson();
    await userEvent.click(screen.getByRole("button", { name: "Show answer" }));
    await userEvent.click(screen.getByRole("button", { name: "I knew it" }));
    await userEvent.click(screen.getByRole("button", { name: "Show answer" }));
    await userEvent.click(screen.getByRole("button", { name: "Again" }));

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    const prefix = "a1/kennenlernen/hallo-und-guten-tag:flashcard-gruesse:";
    expect(saved.vocab[`${prefix}0`]).toEqual({ correct: 1, known: false });
    expect(saved.vocab[`${prefix}1`]).toEqual({ correct: 0, known: false });
    expect(saved.seenFlashcards).toEqual([`${prefix}0`, `${prefix}1`]);
  });

  it("splits large exercise lists into manageable practice sets", async () => {
    const many: Exercise[] = Array.from({ length: 10 }, (_, index) => ({
      id: `mc-${index + 1}`,
      type: "multiple-choice",
      title: `Frage ${index + 1}`,
      instruction: "Pick one answer.",
      prompt: `Prompt ${index + 1}`,
      options: ["A", "B"],
      correctIndex: 0,
    }));
    render(
      <ProgressProvider>
        <LessonExercises
          levelId="a1"
          unitId="kennenlernen"
          lessonId="hallo-und-guten-tag"
          exercises={many}
          nextLesson={null}
          lessonStatus="ready"
        />
      </ProgressProvider>,
    );

    expect(screen.getByText("Practice set 1 of 2")).toBeInTheDocument();
    expect(screen.getByText("Exercise 1")).toBeInTheDocument();
    expect(screen.getByText("Exercise 8")).toBeInTheDocument();
    expect(screen.queryByText("Exercise 9")).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Next set" }));
    expect(screen.getByText("Practice set 2 of 2")).toBeInTheDocument();
    expect(screen.getByText("Exercise 9")).toBeInTheDocument();
    expect(screen.queryByText("Exercise 1")).not.toBeInTheDocument();
  });

  it("uses a compact selector for very long exercise lists", () => {
    const many: Exercise[] = Array.from({ length: 90 }, (_, index) => ({
      id: `mc-${index + 1}`,
      type: "multiple-choice",
      title: `Frage ${index + 1}`,
      instruction: "Pick one answer.",
      prompt: `Prompt ${index + 1}`,
      options: ["A", "B"],
      correctIndex: 0,
    }));
    render(
      <ProgressProvider>
        <LessonExercises
          levelId="a1"
          unitId="exam-prep"
          lessonId="goethe-a1-pruefung-01-alltag"
          exercises={many}
          nextLesson={null}
          lessonStatus="ready"
        />
      </ProgressProvider>,
    );
    expect(screen.getByText("Practice set 1 of 12")).toBeInTheDocument();
    expect(
      screen.getByLabelText("Jump to practice set"),
    ).toBeInTheDocument();
  });
});