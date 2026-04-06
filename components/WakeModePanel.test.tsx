import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WakeModePanel from "./WakeModePanel";

describe("WakeModePanel", () => {
  it("renders both mode buttons", () => {
    render(<WakeModePanel mode={null} onChange={() => {}} />);
    expect(screen.getByText("5 AM Day")).toBeInTheDocument();
    expect(screen.getByText("9 AM Day")).toBeInTheDocument();
  });

  it("does not show routine when no mode is selected", () => {
    render(<WakeModePanel mode={null} onChange={() => {}} />);
    expect(screen.queryByText(/Meditate/)).not.toBeInTheDocument();
  });

  it("shows 5am routine when 5am is selected", () => {
    render(<WakeModePanel mode="5am" onChange={() => {}} />);
    expect(screen.getByText(/Meditate/)).toBeInTheDocument();
    expect(screen.getByText(/Move your body/)).toBeInTheDocument();
  });

  it("shows 9am routine when 9am is selected", () => {
    render(<WakeModePanel mode="9am" onChange={() => {}} />);
    expect(screen.getByText(/No drifting/)).toBeInTheDocument();
    expect(screen.getByText(/Start work early/)).toBeInTheDocument();
  });

  it("calls onChange with '5am' when 5 AM button clicked and no mode set", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<WakeModePanel mode={null} onChange={onChange} />);

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[0]); // 5 AM Day
    expect(onChange).toHaveBeenCalledWith("5am");
  });

  it("calls onChange with null to toggle off 5am", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<WakeModePanel mode="5am" onChange={onChange} />);

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[0]); // 5 AM Day (active)
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it("calls onChange with '9am' when 9 AM button clicked", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<WakeModePanel mode={null} onChange={onChange} />);

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[1]); // 9 AM Day
    expect(onChange).toHaveBeenCalledWith("9am");
  });
});
