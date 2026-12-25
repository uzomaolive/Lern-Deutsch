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
    for (const heading of ["Courses", "Exam Preparation", "Practice", "Find Your Level"]) {
      expect(within(nav).getByText(heading)).toBeInTheDocument();
    }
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
    expect(within(mobile).getByRole("link", { name: "A1 Course" })).toHaveAttribute(
      "href",
      "/#level-a1",
    );

    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("navigation", { name: "Mobile menu" })).not.toBeInTheDocument();
  });
});
