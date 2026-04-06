import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import DailyScore from "./DailyScore";
import { createEmptyDay, HABIT_KEYS, HabitKey, HabitStatus } from "@/lib/types";

function makeHabits(count: number): Record<HabitKey, HabitStatus> {
  const habits = createEmptyDay().habits;
  for (let i = 0; i < count && i < HABIT_KEYS.length; i++) {
    habits[HABIT_KEYS[i]] = "done";
  }
  return habits;
}

describe("DailyScore", () => {
  it("displays 0/5 for empty habits", () => {
    render(<DailyScore habits={createEmptyDay().habits} />);
    expect(screen.getByText("0/5")).toBeInTheDocument();
  });

  it("displays correct score", () => {
    render(<DailyScore habits={makeHabits(3)} />);
    expect(screen.getByText("3/5")).toBeInTheDocument();
  });

  it("displays 5/5 for perfect day", () => {
    render(<DailyScore habits={makeHabits(5)} />);
    expect(screen.getByText("5/5")).toBeInTheDocument();
  });

  it("shows zero day message when score is 0", () => {
    render(<DailyScore habits={createEmptyDay().habits} />);
    expect(
      screen.getAllByText(/Just do one small thing today/).length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByText(/No zero days/).length).toBeGreaterThan(0);
  });

  it("shows perfect day message when score is 5", () => {
    render(<DailyScore habits={makeHabits(5)} />);
    expect(screen.getAllByText(/Perfect day/).length).toBeGreaterThan(0);
  });

  it("shows effort message for score 3-4", () => {
    render(<DailyScore habits={makeHabits(3)} />);
    expect(screen.getAllByText(/Good effort/).length).toBeGreaterThan(0);
  });

  it("shows showed-up message for score 1-2", () => {
    render(<DailyScore habits={makeHabits(1)} />);
    expect(screen.getAllByText(/You still showed up/).length).toBeGreaterThan(
      0,
    );
  });
});
