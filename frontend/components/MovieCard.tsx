"use client";
import React from "react";
import { MovieSummary } from "./api";

interface Props {
  movie: MovieSummary;
  isFavorite: boolean;
  onToggle(): void;
}
export const MovieCard = ({ movie, isFavorite, onToggle }: Props) => {
  return (
    <div className="card">
      {movie.Poster && movie.Poster !== "N/A" ? (
        <img src={movie.Poster} alt={movie.Title} />
      ) : (
        <div style={{ height: 240, background: "#333", borderRadius: 4 }} />
      )}
      <strong
        className="card-title"
        title={movie.Title}
        style={{ marginTop: 8 }}
      >
        {movie.Title}
      </strong>
      <span className="card-meta">{movie.Year}</span>
      <button
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        onClick={onToggle}
        className="heart-btn"
        style={{ marginTop: 8 }}
      >
        <span aria-hidden="true" style={{ fontSize: 22, lineHeight: 1 }}>
          {isFavorite ? "❤️" : "🤍"}
        </span>
      </button>
    </div>
  );
}
