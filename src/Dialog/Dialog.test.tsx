import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dialog } from "./Dialog.js";

describe("Dialog", () => {
  it("is named by its title", () => {
    render(
      <Dialog open title="Delete project" onConfirm={() => {}} onClose={() => {}}>
        This cannot be undone.
      </Dialog>,
    );
    expect(screen.getByRole("dialog", { name: "Delete project" })).toBeInTheDocument();
  });

  it("closes on Escape", async () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="Delete project" onConfirm={() => {}} onClose={onClose}>
        This cannot be undone.
      </Dialog>,
    );
    await userEvent.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalled();
  });

  it("confirms", async () => {
    const onConfirm = vi.fn();
    render(
      <Dialog open title="Delete project" onConfirm={onConfirm} onClose={() => {}}>
        This cannot be undone.
      </Dialog>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(onConfirm).toHaveBeenCalled();
  });
});
