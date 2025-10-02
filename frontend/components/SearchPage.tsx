"use client";
import React, { useEffect, useState } from "react";
import { SearchBar } from "./SearchBar";
import { ResultsInfo } from "./ResultsInfo";
import { Pagination } from "./Pagination";
import { Spinner } from "./Spinner";
import { MovieCard } from "./MovieCard";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  searchMovies,
  addFavorite,
  removeFavorite,
  listFavorites,
} from "./api";
import { useNotify } from "./Notifications";

export const SearchPage = () => {
  const [searchInput, setSearchInput] = useState("batman");
  const [searchTerm, setSearchTerm] = useState("batman");
  const [currentPage, setCurrentPage] = useState(1);
  const MIN_SEARCH_LENGTH = 3;

  // Debounce raw input into committed search term
  useEffect(() => {
    const id = setTimeout(() => {
      const trimmed = searchInput.trim();
      if (trimmed !== searchTerm) {
        setCurrentPage(1); // reset pagination on new search term
        setSearchTerm(trimmed);
      }
    }, 400);
    return () => clearTimeout(id);
  }, [searchInput, searchTerm]);

  const queryClient = useQueryClient();

  const notifyUser = useNotify();

  const moviesQuery = useQuery({
    queryKey: ["movies", searchTerm, currentPage],
    queryFn: () => searchMovies(searchTerm, currentPage),
    placeholderData: (previousData) => previousData,
    enabled: searchTerm.length >= MIN_SEARCH_LENGTH,
  });
  const favoritesQuery = useQuery({
    queryKey: ["favorites"],
    queryFn: listFavorites,
  });

  const addFavoriteMutation = useMutation({
    mutationFn: addFavorite,
    onMutate: async (movie) => {
      await queryClient.cancelQueries({ queryKey: ["favorites"] });
      const previousFavorites =
        queryClient.getQueryData<any>(["favorites"]) || [];
      const alreadyExists = previousFavorites.some(
        (f: any) => f.imdbID === movie.imdbID,
      );
      if (alreadyExists) {
        notifyUser("Already in favorites", "info");
        return { prev: previousFavorites };
      }
      notifyUser("Added to favorites", "success");
      queryClient.setQueryData(["favorites"], [...previousFavorites, movie]);
      return { prev: previousFavorites };
    },
    onError: (_err, _movie, ctx) => {
      notifyUser("Failed to add favorite", "error");
      if (ctx?.prev) queryClient.setQueryData(["favorites"], ctx.prev);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });
  const removeFavoriteMutation = useMutation({
    mutationFn: (favoriteId: string) => removeFavorite(favoriteId),
    onMutate: async (favoriteId: string) => {
      notifyUser("Removed favorite", "info");
      await queryClient.cancelQueries({ queryKey: ["favorites"] });
      const previousFavorites = queryClient.getQueryData<any>(["favorites"]);
      if (previousFavorites) {
        queryClient.setQueryData(
          ["favorites"],
          previousFavorites.filter((m: any) => m.imdbID !== favoriteId),
        );
      }
      return { prev: previousFavorites };
    },
    onError: (_err, _id, ctx) => {
      notifyUser("Failed to remove favorite", "error");
      if (ctx?.prev) queryClient.setQueryData(["favorites"], ctx.prev);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  const favoriteIds = new Set(
    favoritesQuery.data?.map((favorite) => favorite.imdbID),
  );

  const totalResults = moviesQuery.data?.total || 0;
  const RESULTS_PER_PAGE = 10; // OMDb returns up to 10 per page
  const totalPages = totalResults
    ? Math.ceil(totalResults / RESULTS_PER_PAGE)
    : 0;

  return (
    <div>
      <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto" }}>
        <h1 style={{ marginTop: 0, fontSize: '3rem', letterSpacing: '1px', textAlign: 'center' }}>Movie Search</h1>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: 12,
          }}
        >
          <SearchBar
            input={searchInput}
            minLength={MIN_SEARCH_LENGTH}
            onInputChange={setSearchInput}
            onSubmit={(term) => {
              setCurrentPage(1);
              setSearchTerm(term);
              queryClient.invalidateQueries({ queryKey: ["movies"] });
            }}
          />
        </div>
        {searchTerm.length < MIN_SEARCH_LENGTH && (
          <p style={{ opacity: 0.7 }}>
            Type at least {MIN_SEARCH_LENGTH} characters to search.
          </p>
        )}
        {moviesQuery.isFetching && <Spinner />}
      </div>
      <div
        className="grid"
        style={{
          opacity: moviesQuery.isFetching ? 0.6 : 1,
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        {moviesQuery.data?.results?.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            isFavorite={favoriteIds.has(movie.imdbID)}
            onToggle={() =>
              favoriteIds.has(movie.imdbID)
                ? removeFavoriteMutation.mutate(movie.imdbID)
                : addFavoriteMutation.mutate(movie)
            }
          />
        ))}
      </div>
      <div style={{ textAlign: "center" }}>
        <Pagination
          page={currentPage}
          totalPages={totalPages}
          onChange={(p) => setCurrentPage(p)}
        />
        <ResultsInfo
          show={searchTerm.length >= MIN_SEARCH_LENGTH && moviesQuery.isFetched}
          total={totalResults}
          page={currentPage}
          pageCount={totalPages}
          currentCount={moviesQuery.data?.results?.length || 0}
        />
      </div>
      {moviesQuery.isFetched &&
        !moviesQuery.isFetching &&
        searchTerm.length >= MIN_SEARCH_LENGTH &&
        (moviesQuery.data?.results?.length ?? 0) === 0 && (
          <p style={{ textAlign: "center" }}>No results.</p>
        )}
    </div>
  );
}
