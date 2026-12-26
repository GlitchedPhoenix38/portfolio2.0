import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "@/lib/portfolio-content";
import { ProjectDepth } from "./ProjectDepth";

describe("ProjectDepth", () => {
  it("uses current project identity and exposes four real workflow stages per project", () => {
    render(<ProjectDepth />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(projects.length);
    for (const project of projects) {
      fireEvent.click(screen.getByRole("tab", { name: project.name }));
      const panel = screen.getByRole("tabpanel");
      expect(screen.getByRole("tab", { name: project.name })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(within(panel).getAllByRole("button")).toHaveLength(4);
      expect(within(panel).getByRole("link", { name: /read the source/i })).toHaveAttribute(
        "href",
        project.href,
      );
      expect(within(panel).getAllByRole("button")[0]).toHaveAttribute("aria-pressed", "true");
    }
  }, 15000);

  it("changes only the selected detail and resets it when choosing another project", () => {
    render(<ProjectDepth />);
    fireEvent.click(screen.getByRole("button", { name: "Stage 3: Reason & route" }));
    expect(screen.getByRole("button", { name: "Stage 3: Reason & route" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    const panel = screen.getByRole("tabpanel");
    expect(within(panel).getByRole("heading", { name: "Reason & route" })).toBeVisible();
    expect(within(panel).getByText(/structured tools enforce confirmations/i)).toBeVisible();
    const transcription = projects.find((project) =>
      project.kind.toLowerCase().includes("transcription"),
    );
    expect(transcription).toBeDefined();
    fireEvent.click(screen.getByRole("tab", { name: transcription!.name }));
    expect(within(panel).getByRole("heading", { name: "Open media" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Stage 1: Open media" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("implements roving focus and keyboard tab selection, including wrap and Home/End", () => {
    render(<ProjectDepth />);
    const tabs = screen.getAllByRole("tab");
    const first = tabs[0]!;
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowUp" });
    const last = tabs.at(-1)!;
    expect(last).toHaveFocus();
    expect(last).toHaveAttribute("aria-selected", "true");
    expect(first).toHaveAttribute("tabindex", "-1");
    fireEvent.keyDown(last, { key: "Home" });
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(tabs[1]).toHaveFocus();
    fireEvent.keyDown(tabs[1]!, { key: "End" });
    expect(last).toHaveFocus();
  });
});
