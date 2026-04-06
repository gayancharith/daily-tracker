import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HabitCard from "./HabitCard";

describe("HabitCard", () => {
  const defaultProps = {
    habitKey: "meditation" as const,
    status: null as import("@/lib/types").HabitStatus,
    onStatusChange: () => {},
  };

  it("renders the habit label and icon", () => {
    render(<HabitCard {...defaultProps} />);
    expect(screen.getByText("Meditation")).toBeInTheDocument();
    expect(screen.getByText("🧘")).toBeInTheDocument();
  });

  it("renders three status buttons", () => {
    render(<HabitCard {...defaultProps} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(3);
    expect(buttons[0]).toHaveTextContent("Done");
    expect(buttons[1]).toHaveTextContent("Partial");
    expect(buttons[2]).toHaveTextContent("Missed");
  });

  it("calls onStatusChange with the habit key and status when clicked", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<HabitCard {...defaultProps} onStatusChange={onChange} />);

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[0]); // Done
    expect(onChange).toHaveBeenCalledWith("meditation", "done");
  });

  it("toggles status to null when clicking the active status", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <HabitCard {...defaultProps} status="done" onStatusChange={onChange} />,
    );

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[0]); // Done (active)
    expect(onChange).toHaveBeenCalledWith("meditation", null);
  });

  it("sets a different status when clicking a non-active button", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <HabitCard {...defaultProps} status="done" onStatusChange={onChange} />,
    );

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[2]); // Missed
    expect(onChange).toHaveBeenCalledWith("meditation", "missed");
  });

  it("renders correct label for different habit keys", () => {
    render(<HabitCard {...defaultProps} habitKey="exercise" />);
    expect(screen.getByText("Exercise / Walk")).toBeInTheDocument();
    expect(screen.getByText("🏃")).toBeInTheDocument();
  });
});
