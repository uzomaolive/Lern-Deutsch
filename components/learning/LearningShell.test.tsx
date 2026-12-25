import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProgressProvider } from "@/components/progress/ProgressProvider";
import type { SidebarLevel } from "@/lib/navigation/course";
import { LearningShell } from "./LearningShell";

const nav = vi.hoisted(() => ({ pathname: "/dashboard" }));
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
            exerciseCount: 1,
            durationMinutes: 12,
          },
        ],
      },
    ],
  },
];

function renderShell(pathname = "/dashboard") {
  nav.pathname = pathname;
  return render(
    <ProgressProvider>
      <LearningShell levels={levels}>
        <div>Page content</div>
      </LearningShell>
    </ProgressProvider>,
  );
}

describe("LearningShell", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders the persistent sidebar, mobile context bar, and bottom shortcuts", () => {
    renderShell();

    const sidebar = screen.getByRole("complementary", {
      name: "Learning sidebar",
    });
    expect(
      within(sidebar).getByRole("group", { name: "Course level" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Page content")).toBeInTheDocument();
    expect(screen.getByText("A1 and A2 courses")).toBeInTheDocument();

    const mobileShortcuts = screen.getByRole("navigation", {
      name: "Mobile learning shortcuts",
    });
    expect(
      within(mobileShortcuts).getByRole("link", { name: "My Progress" }),
    ).toHaveAttribute("aria-current", "page");
    expect(
      within(mobileShortcuts).getByRole("link", { name: "Vocabulary" }),
    ).toHaveAttribute("href", "/review");
    expect(
      within(mobileShortcuts).getByRole("link", { name: "Exam Prep" }),
    ).toHaveAttribute("href", "/exam");
  });

  it("shows the current lesson in the mobile context bar", () => {
    renderShell("/l/a1/u1/l1");
    expect(screen.getByText("A1 · Erste Lektion")).toBeInTheDocument();
  });

  it("opens and closes the mobile course menu with the close button and Escape", async () => {
    renderShell();

    const trigger = screen.getByRole("button", { name: "Open course menu" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("dialog", { name: "Course navigation" }),
    ).not.toBeInTheDocument();

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const dialog = screen.getByRole("dialog", { name: "Course navigation" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(
      within(dialog).getByRole("group", { name: "Course level" }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("button", { name: "Close course navigation" }),
    ).toHaveFocus();

    await userEvent.click(
      within(dialog).getByRole("button", { name: "Close course navigation" }),
    );
    expect(
      screen.queryByRole("dialog", { name: "Course navigation" }),
    ).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    await userEvent.click(trigger);
    await userEvent.keyboard("{Escape}");
    expect(
      screen.queryByRole("dialog", { name: "Course navigation" }),
    ).not.toBeInTheDocument();
  });
});
