import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { DashboardView } from "./DashboardView";
import { ProgressProvider } from "@/components/progress/ProgressProvider";

const levels = [
  {
    id: "a1" as const,
    title: "A1",
    units: [
      {
        id: "u1",
        title: "Unit 1",
        lessons: [
          {
            id: "l1",
            title: "Lesson 1",
            key: "a1/u1/l1",
            exerciseKeys: ["a1/u1/l1:e1"],
          },
        ],
      },
    ],
  },
  {
    id: "a2" as const,
    title: "A2",
    units: [],
  },
];

describe("DashboardView", () => {
  beforeEach(() => localStorage.clear());

  it("shows completion, metrics, daily goal, and quick links", async () => {
    render(
      <ProgressProvider>
        <DashboardView levels={levels} />
      </ProgressProvider>,
    );
    expect(await screen.findByText("A1 completion")).toBeInTheDocument();
    expect(screen.getByText("A2 completion")).toBeInTheDocument();
    expect(screen.getByText("Vocabulary learned")).toBeInTheDocument();
    expect(screen.getByText("Weakest topics")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Placement test/i })).toHaveAttribute(
      "href",
      "/placement",
    );
    expect(screen.getByText(/Keep the streak alive/i)).toBeInTheDocument();
  });
});
