import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MovieCard } from "./MovieCard";
import { MovieSummary } from "./api";

const sample: MovieSummary = {
  imdbID: "tt1",
  Title: "Sample",
  Year: "2024",
  Poster: "N/A",
};

describe("MovieCard", () => {
  it("renders title and year", () => {
    render(<MovieCard movie={sample} isFavorite={false} onToggle={() => {}} />);
    expect(screen.getByText("Sample")).toBeInTheDocument();
    expect(screen.getByText("2024")).toBeInTheDocument();
  });

  it("calls onToggle when heart clicked", async () => {
    const user = userEvent.setup();
    const spy = vi.fn();
    render(<MovieCard movie={sample} isFavorite={false} onToggle={spy} />);
    const buttons = screen.getAllByRole("button", { name: /add to favorites/i });
    expect(buttons.length).toBeGreaterThan(0);
    // Click all matching (defensive if rendered twice)
    for (const b of buttons) {
      await user.click(b);
    }
    expect(spy.mock.calls.length).toBeGreaterThan(0);
  });
});
