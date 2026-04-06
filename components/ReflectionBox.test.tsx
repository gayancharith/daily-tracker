import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ReflectionBox from "./ReflectionBox";

describe("ReflectionBox", () => {
  it("renders the label", () => {
    render(<ReflectionBox value="" onChange={() => {}} />);
    expect(screen.getByText("Today my mind was mostly...")).toBeInTheDocument();
  });

  it("renders the textarea with placeholder", () => {
    render(<ReflectionBox value="" onChange={() => {}} />);
    const textareas = screen.getAllByRole("textbox");
    expect(textareas.length).toBeGreaterThan(0);
  });

  it("displays the current value", () => {
    render(<ReflectionBox value="Feeling great" onChange={() => {}} />);
    expect(screen.getByDisplayValue("Feeling great")).toBeInTheDocument();
  });

  it("calls onChange when text is typed", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ReflectionBox value="" onChange={onChange} />);

    const textarea = screen.getAllByRole("textbox")[0];
    await user.type(textarea, "A");
    expect(onChange).toHaveBeenCalledWith("A");
  });
});
