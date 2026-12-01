import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { TextField } from "./TextField.js";

describe("TextField", () => {
  it("labels the input", () => {
    render(<TextField label="Email" value="" onChange={() => {}} />);
    expect(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
  });

  it("reports every edit", async () => {
    const onChange = vi.fn();
    render(<TextField label="Email" value="" onChange={onChange} />);
    await userEvent.type(screen.getByRole("textbox"), "a");
    expect(onChange).toHaveBeenCalledWith("a");
  });

  it("announces an error and marks the field invalid", () => {
    render(
      <TextField label="Email" value="x" onChange={() => {}} error="Enter an email address" />,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Enter an email address");
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("describes the input with its hint", () => {
    render(<TextField label="Email" value="" onChange={() => {}} hint="We never share it" />);
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription("We never share it");
  });

  it("does not accept input while disabled", async () => {
    const onChange = vi.fn();
    render(<TextField label="Email" value="" onChange={onChange} disabled />);
    await userEvent.type(screen.getByRole("textbox"), "a");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<TextField label="Email" value="" onChange={() => {}} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
