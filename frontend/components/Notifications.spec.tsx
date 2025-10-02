import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { NotificationsProvider, useNotify } from "./Notifications";

function Demo() {
  const notify = useNotify();
  return <button onClick={() => notify("Hello", "success")}>Fire</button>;
}

describe("Notifications", () => {
  it("shows a notification when notify called", async () => {
    render(
      <NotificationsProvider>
        <Demo />
      </NotificationsProvider>,
    );
    const btn = screen.getByRole("button", { name: "Fire" });
    btn.click();
    await expect(screen.findByText("Hello")).resolves.toBeInTheDocument();
  });
});
