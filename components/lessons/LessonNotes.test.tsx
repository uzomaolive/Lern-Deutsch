import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { LessonNotes } from "./LessonNotes";
import { ProgressProvider } from "@/components/progress/ProgressProvider";

describe("LessonNotes", () => {
  beforeEach(() => localStorage.clear());

  it("saves and deletes a personal note", async () => {
    render(
      <ProgressProvider>
        <LessonNotes lessonKey="a1/kennenlernen/hallo" />
      </ProgressProvider>,
    );
    const textarea = screen.getByLabelText(/note for this lesson/i);
    await userEvent.type(textarea, "Remember Guten Tag.");
    await userEvent.click(screen.getByRole("button", { name: /save note/i }));
    expect(screen.getByText("Note saved.")).toBeInTheDocument();
    expect(localStorage.getItem("lern-deutsch:progress:v1")).toContain(
      "Remember Guten Tag.",
    );
    await userEvent.click(screen.getByRole("button", { name: /delete note/i }));
    expect(localStorage.getItem("lern-deutsch:progress:v1")).not.toContain(
      "Remember Guten Tag.",
    );
  });
});
