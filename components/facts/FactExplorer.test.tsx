import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { FactExplorer } from "./FactExplorer";
import { didYouKnowFacts, factCategoryLabels } from "@/content/facts";

describe("FactExplorer", () => {
  it("shows a featured fact, switches categories, and shows another fact", async () => {
    render(<FactExplorer />);
    expect(
      screen.getAllByRole("heading", { name: didYouKnowFacts[0].title }).length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByText(didYouKnowFacts[0].bodyEn).length).toBeGreaterThan(0);
    expect(screen.getAllByText(didYouKnowFacts[0].bodyDe).length).toBeGreaterThan(0);

    await userEvent.click(screen.getByRole("button", { name: /Another fact/i }));
    expect(
      screen.getAllByRole("heading", { name: didYouKnowFacts[1].title }).length,
    ).toBeGreaterThan(0);

    await userEvent.click(
      screen.getByRole("button", {
        name: new RegExp(factCategoryLabels.language, "i"),
      }),
    );
    expect(screen.getAllByText("German language").length).toBeGreaterThan(0);
  });
});
