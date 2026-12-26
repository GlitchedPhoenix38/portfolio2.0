import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RecentWork } from "./RecentWork";

describe("RecentWork", () => {
  it("presents the three current projects and explicit public source, playtest and site links", () => {
    render(<RecentWork />);
    const section = screen.getByRole("region", { name: /in the studio now/i });
    expect(within(section).getAllByRole("article")).toHaveLength(3);
    const cards = within(section).getAllByRole("heading", { level: 4 });
    expect(cards.map((heading) => heading.textContent)).toEqual([
      "The Grand Heist",
      "Empire Exchange",
      "Merge Defend",
    ]);
    for (const heading of cards) expect(heading).toBeVisible();
    const links = [
      ["The Grand Heist: Open playtest", "https://money-heist-nu.vercel.app/"],
      ["The Grand Heist: Source", "https://github.com/GlitchedPhoenix38/money-heist"],
      ["Empire Exchange: Source", "https://github.com/GlitchedPhoenix38/empire_exchange"],
      ["Merge Defend: Browser game", "https://merge-defend-game.vercel.app/"],
      ["Merge Defend: Website", "https://merge-and-defend-website.vercel.app/"],
    ];
    // One semantic link query avoids repeated expensive role computation
    // under a contended test runner while checking every exact public URL.
    const actual = within(section).getAllByRole("link");
    expect(actual).toHaveLength(5);
    expect(
      actual.map((link) => [link.getAttribute("aria-label"), link.getAttribute("href")]),
    ).toEqual(links);
    expect(
      actual.some((link) => /Merge Defend: Source/i.test(link.getAttribute("aria-label") ?? "")),
    ).toBe(false);
    expect(within(section).getByText(/No real-money trading/i)).toBeVisible();
    expect(within(section).getByText("Development playtest")).toBeVisible();
    expect(within(section).getByText("In development")).toBeVisible();
  }, 20000);
});
