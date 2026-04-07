import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MonthlyView from "./MonthlyView";

const today = new Date();

beforeEach(() => {
  localStorage.clear();
});

describe("MonthlyView", () => {
  it("renders weekday headers", () => {
    render(<MonthlyView selectedDate={today} onSelectDate={() => {}} />);
    expect(screen.getByText("Sun")).toBeInTheDocument();
    expect(screen.getByText("Mon")).toBeInTheDocument();
    expect(screen.getByText("Sat")).toBeInTheDocument();
  });

  it("renders the current month name", () => {
    render(<MonthlyView selectedDate={today} onSelectDate={() => {}} />);
    const now = new Date();
    const monthLabel = now.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    expect(screen.getAllByText(monthLabel).length).toBeGreaterThan(0);
  });

  it("renders day numbers for the current month", () => {
    render(<MonthlyView selectedDate={today} onSelectDate={() => {}} />);
    // Day 15 should exist as a button
    const buttons = screen.getAllByRole("button");
    const day15 = buttons.find((b) => b.textContent?.includes("15"));
    expect(day15).toBeDefined();
  });

  it("renders prev and next buttons", () => {
    render(<MonthlyView selectedDate={today} onSelectDate={() => {}} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons.some((b) => b.textContent?.includes("Prev"))).toBe(true);
    expect(buttons.some((b) => b.textContent?.includes("Next"))).toBe(true);
  });

  it("navigates to previous month", async () => {
    const user = userEvent.setup();
    render(<MonthlyView selectedDate={today} onSelectDate={() => {}} />);

    const buttons = screen.getAllByRole("button");
    const prevBtn = buttons.find((b) => b.textContent?.includes("Prev"))!;
    await user.click(prevBtn);
    const prevMonth = new Date();
    prevMonth.setMonth(prevMonth.getMonth() - 1);
    const monthLabel = prevMonth.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    expect(screen.getAllByText(monthLabel).length).toBeGreaterThan(0);
  });

  it("calls onSelectDate when a day is clicked", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<MonthlyView selectedDate={today} onSelectDate={onSelect} />);

    // Find a day button (day 2 to avoid ambiguity)
    const buttons = screen.getAllByRole("button");
    const day2 = buttons.find(
      (b) => b.textContent?.trim() === "2" || b.textContent?.trim() === "20",
    );
    expect(day2).toBeDefined();
    await user.click(day2!);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("renders the color legend", () => {
    render(<MonthlyView selectedDate={today} onSelectDate={() => {}} />);
    expect(screen.getAllByText("Less").length).toBeGreaterThan(0);
    expect(screen.getAllByText("More").length).toBeGreaterThan(0);
  });
});
