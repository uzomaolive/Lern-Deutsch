import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProgressProvider } from "@/components/progress/ProgressProvider";
import { emptyState, STORAGE_KEY } from "@/lib/progress/store";
import type { SidebarLevel } from "@/lib/navigation/course";
import { CourseSidebar } from "./CourseSidebar";

const nav = vi.hoisted(() => ({ pathname: "/l/a1/u1/l1" }));
vi.mock("next/navigation", () => ({
  usePathname: () => nav.pathname,
}));

const levels: SidebarLevel[] = [
  {
    id: "a1",
    title: "A1",
    subtitle: "Beginner",
    units: [
      {
        id: "u1",
        title: "Kapitel Eins",
        lessons: [
          {
            id: "l1",
            title: "Erste Lektion",
            status: "ready",
            exerciseCount: 2,
            durationMinutes: 12,
          },
          {
            id: "l2",
            title: "Zweite Lektion",
            status: "planned",
            exerciseCount: 0,
            durationMinutes: 5,
          },
        ],
      },
      {
        id: "u2",
        title: "Kapitel Zwei",
        lessons: [
          {
            id: "l3",
            title: "Dritte Lektion",
            status: "ready",
            exerciseCount: 1,
            durationMinutes: 8,
          },
        ],
      },
    ],
  },
  {
    id: "a2",
    title: "A2",
    subtitle: "Elementary",
    units: [
      {
        id: "a2u1",
        title: "A2 Kapitel",
        lessons: [
          {
            id: "a2l1",
            title: "A2 Lektion",
            status: "ready",
            exerciseCount: 1,
            durationMinutes: 10,
          },
        ],
      },
    ],
  },
];

function renderSidebar(props?: { showShortcuts?: boolean }) {
  return render(
    <ProgressProvider>
      <CourseSidebar levels={levels} {...props} />
    </ProgressProvider>,
  );
}

describe("CourseSidebar", () => {
  beforeEach(() => {
    nav.pathname = "/l/a1/u1/l1";
    localStorage.clear();
  });

  it("renders the level switcher, open unit, numbered lessons, durations, ring, and locked lessons", async () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...emptyState(),
        exercises: { "a1/u1/l1:e1": { best: 80, attempts: 1 } },
      }),
    );

    renderSidebar();

    const switcher = screen.getByRole("group", { name: "Course level" });
    expect(
      within(switcher).getByRole("button", { name: "A1 course" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      within(switcher).getByRole("button", { name: "A2 course" }),
    ).toHaveAttribute("aria-pressed", "false");
    expect(
      within(switcher).getByRole("button", {
        name: "B1 course, locked, coming soon",
      }),
    ).toBeInTheDocument();
    expect(
      within(switcher).getByRole("button", {
        name: "B2 course, locked, coming soon",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /Kapitel Eins/ }),
    ).toHaveAttribute("aria-expanded", "true");
    const lessonLink = screen.getByRole("link", { name: /Erste Lektion/ });
    expect(lessonLink).toHaveAttribute("href", "/l/a1/u1/l1");
    expect(lessonLink).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByText("12 min")).toBeInTheDocument();
    expect(
      await screen.findByRole("img", {
        name: "Erste Lektion progress: 50%",
      }),
    ).toBeInTheDocument();
    expect(
      await screen.findByText("0 of 2 lessons complete"),
    ).toBeInTheDocument();
    expect(screen.getByText("Zweite Lektion")).toBeInTheDocument();
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Locked lesson" }),
    ).toBeInTheDocument();
  });

  it("switches levels, toggles units, and shows the locked level panel", async () => {
    renderSidebar();

    await userEvent.click(screen.getByRole("button", { name: "A2 course" }));
    expect(
      screen.getByRole("button", { name: "A2 course" }),
    ).toHaveAttribute("aria-pressed", "true");
    const a2Unit = screen.getByRole("button", { name: /A2 Kapitel/ });
    expect(a2Unit).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("link", { name: /A2 Lektion/ }),
    ).toBeInTheDocument();

    await userEvent.click(a2Unit);
    expect(a2Unit).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("link", { name: /A2 Lektion/ }),
    ).not.toBeInTheDocument();
    await userEvent.click(a2Unit);
    expect(
      screen.getByRole("link", { name: /A2 Lektion/ }),
    ).toBeInTheDocument();

    await userEvent.click(
      screen.getByRole("button", {
        name: "B1 course, locked, coming soon",
      }),
    );
    expect(screen.getByText("B1 course is locked")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "B1 locked" })).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /A2 Lektion/ }),
    ).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Back to A1" }));
    expect(
      screen.getByRole("link", { name: /Erste Lektion/ }),
    ).toBeInTheDocument();
  });

  it("follows a route change to another level and opens its unit", async () => {
    const { rerender } = renderSidebar();
    expect(
      screen.getByRole("link", { name: /Erste Lektion/ }),
    ).toHaveAttribute("aria-current", "page");

    nav.pathname = "/l/a2/a2u1/a2l1";
    rerender(
      <ProgressProvider>
        <CourseSidebar levels={levels} />
      </ProgressProvider>,
    );

    expect(
      screen.getByRole("button", { name: "A2 course" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: /A2 Kapitel/ }),
    ).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("link", { name: /A2 Lektion/ }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("renders the five shortcut links and highlights the current route", () => {
    nav.pathname = "/dashboard";
    renderSidebar({ showShortcuts: true });

    const shortcuts = screen.getByRole("navigation", {
      name: "Learning shortcuts",
    });
    expect(
      within(shortcuts).getByRole("link", { name: "My Progress" }),
    ).toHaveAttribute("href", "/dashboard");
    expect(
      within(shortcuts).getByRole("link", { name: "My Progress" }),
    ).toHaveAttribute("aria-current", "page");
    expect(
      within(shortcuts).getByRole("link", { name: "Vocabulary" }),
    ).toHaveAttribute("href", "/review");
    expect(
      within(shortcuts).getByRole("link", { name: "Speaking" }),
    ).toHaveAttribute("href", "/practice");
    expect(
      within(shortcuts).getByRole("link", { name: "Games" }),
    ).toHaveAttribute("href", "/games");
    expect(
      within(shortcuts).getByRole("link", { name: "Exam Prep" }),
    ).toHaveAttribute("href", "/exam");
  });
});
