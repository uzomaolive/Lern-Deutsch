import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/components/auth/AuthProvider", () => ({
  useAuth: () => ({
    configured: false,
    loading: false,
    user: null,
    signIn: vi.fn(),
    signUp: vi.fn(),
    signInWithGoogle: vi.fn(),
    signOut: vi.fn(),
  }),
}));

import { SiteHeader } from "./SiteHeader";

describe("SiteHeader", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: () => ({
        matches: false,
        addEventListener: () => {},
        removeEventListener: () => {},
      }),
    });
  });

  it("renders the grouped desktop navigation and account actions", () => {
    render(<SiteHeader />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Learn German" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(within(nav).getByRole("link", { name: "Tools & Guides" })).toHaveAttribute(
      "href",
      "/tools",
    );
    for (const heading of [
      "Courses",
      "Exam Preparation",
      "Practice",
      "Find Your Level",
      "Study tools",
      "Everyday German",
      "Practice & account",
    ]) {
      expect(within(nav).getByText(heading)).toBeInTheDocument();
    }
    expect(within(nav).getByRole("link", { name: "A1 Course" })).toHaveAttribute(
      "href",
      "/#level-a1",
    );
    expect(within(nav).getByRole("link", { name: "Goethe A1 Prep" })).toHaveAttribute(
      "href",
      "/exam",
    );
    expect(within(nav).getAllByRole("link", { name: "Placement Test" })[0]).toHaveAttribute(
      "href",
      "/placement",
    );
    expect(screen.getAllByRole("link", { name: "Sign in" })[0]).toHaveAttribute(
      "href",
      "/account",
    );
    expect(screen.getAllByRole("link", { name: "Start learning" }).length).toBeGreaterThan(0);
  });

  it("opens and closes the mobile menu with accessible controls", async () => {
    render(<SiteHeader />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile menu" })).not.toBeInTheDocument();

    await userEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    const mobile = screen.getByRole("navigation", { name: "Mobile menu" });
    const learnGerman = within(mobile).getByRole("button", { name: "Learn German" });
    const tools = within(mobile).getByRole("button", { name: "Tools & Guides" });
    expect(learnGerman).toHaveAttribute("aria-expanded", "false");
    expect(tools).toHaveAttribute("aria-expanded", "false");
    expect(within(mobile).queryByRole("link", { name: "A1 Course" })).not.toBeInTheDocument();

    await userEvent.click(learnGerman);
    expect(learnGerman).toHaveAttribute("aria-expanded", "true");
    expect(within(mobile).getByRole("link", { name: "A1 Course" })).toHaveAttribute(
      "href",
      "/#level-a1",
    );

    await userEvent.click(tools);
    expect(tools).toHaveAttribute("aria-expanded", "true");
    expect(learnGerman).toHaveAttribute("aria-expanded", "false");
    expect(within(mobile).queryByRole("link", { name: "A1 Course" })).not.toBeInTheDocument();
    expect(within(mobile).getByRole("link", { name: "Account & sync" })).toHaveAttribute(
      "href",
      "/account",
    );

    await userEvent.click(within(mobile).getByRole("link", { name: "Account & sync" }));
    expect(screen.queryByRole("navigation", { name: "Mobile menu" })).not.toBeInTheDocument();
  });

  it("closes the mobile menu with Escape", async () => {
    render(<SiteHeader />);
    await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("navigation", { name: "Mobile menu" })).toBeInTheDocument();

    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("navigation", { name: "Mobile menu" })).not.toBeInTheDocument();
  });
});
