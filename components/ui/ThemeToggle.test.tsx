import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { ThemeToggle } from "./ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }),
    });
  });

  it("toggles dark mode and stores the preference", async () => {
    render(<ThemeToggle />);
    const button = await screen.findByRole("button", { name: /switch to dark mode/i });
    await userEvent.click(button);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem("lern-deutsch:theme")).toBe("dark");
    expect(button).toHaveAccessibleName(/switch to light mode/i);
  });
});
