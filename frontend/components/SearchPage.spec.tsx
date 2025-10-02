import React from "react";
import { describe, it, expect, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchPage } from "./SearchPage";
import * as api from "./api";
import { NotificationsProvider } from "./Notifications";

vi.mock("./api");

function setupMocks() {
  (api.listFavorites as any).mockResolvedValue([]);
  (api.searchMovies as any).mockResolvedValue({
    results: [{ imdbID: "ttx", Title: "X", Year: "2024", Poster: "N/A" }],
    total: 1,
  });
  (api.addFavorite as any).mockResolvedValue(undefined);
  (api.removeFavorite as any).mockResolvedValue(undefined);
}

function renderPage() {
  const client = new QueryClient();
  return render(
    <QueryClientProvider client={client}>
      <NotificationsProvider>
        <SearchPage />
      </NotificationsProvider>
    </QueryClientProvider>,
  );
}

describe("SearchPage optimistic favorite toggle", () => {
  it("optimistically adds favorite and shows notification", async () => {
    setupMocks();
    const user = userEvent.setup();
    renderPage();
    // wait for movie card
    const heart = await screen.findByRole("button", {
      name: /add to favorites/i,
    });
    await user.click(heart);
    // notification should appear
    expect(await screen.findByText(/added to favorites/i)).toBeInTheDocument();
  });
});
