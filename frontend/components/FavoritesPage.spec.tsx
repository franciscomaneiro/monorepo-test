import React from "react";
import { describe, it, expect, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FavoritesPage } from "./FavoritesPage";
import * as api from "./api";
import { NotificationsProvider } from "./Notifications";

vi.mock("./api");

function setupMocks(favs: any[]) {
  (api.listFavorites as any).mockResolvedValue(favs);
  (api.removeFavorite as any).mockResolvedValue(undefined);
}

function renderPage() {
  const client = new QueryClient();
  return render(
    <QueryClientProvider client={client}>
      <NotificationsProvider>
        <FavoritesPage />
      </NotificationsProvider>
    </QueryClientProvider>
  );
}

describe("FavoritesPage", () => {
  it("renders favorites and removes one", async () => {
    setupMocks([
      { imdbID: "tt1", Title: "Fav One", Year: "2020", Poster: "N/A" },
      { imdbID: "tt2", Title: "Fav Two", Year: "2021", Poster: "N/A" }
    ]);
    const user = userEvent.setup();
    renderPage();

    // both titles appear
    expect(await screen.findByText("Fav One")).toBeInTheDocument();
    expect(await screen.findByText("Fav Two")).toBeInTheDocument();

    // click first heart (remove)
    const hearts = await screen.findAllByRole("button", { name: /remove from favorites/i });
    expect(hearts.length).toBeGreaterThan(0);
    await user.click(hearts[0]);

    // notification
    expect(await screen.findByText(/removed favorite/i)).toBeInTheDocument();
  });

  it("shows empty state when no favorites", async () => {
    setupMocks([]);
    renderPage();
    expect(await screen.findByText(/no favorites yet/i)).toBeInTheDocument();
  });
});
