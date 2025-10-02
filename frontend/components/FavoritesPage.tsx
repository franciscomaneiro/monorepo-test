"use client";
import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listFavorites, removeFavorite } from "./api";
import { useNotify } from "./Notifications";
import { MovieCard } from "./MovieCard";
import { Spinner } from "./Spinner";

export const FavoritesPage = () => {
  const queryClient = useQueryClient();
  const favoritesQuery = useQuery({
    queryKey: ["favorites"],
    queryFn: listFavorites,
  });
  const notifyUser = useNotify();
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

  const favorites = favoritesQuery.data || [];
  const loading = favoritesQuery.isLoading || favoritesQuery.isFetching;

  return (
    <div>
      <h1 style={{ fontSize: '3rem', textAlign: 'center', letterSpacing: '1px', marginTop: 0 }}>Favorites {favorites.length ? `(${favorites.length})` : ""}</h1>
      {loading && <Spinner />}
      <div className="grid" style={{ opacity: loading ? 0.6 : 1 }}>
        {favorites.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            isFavorite={true}
            onToggle={() => removeFavoriteMutation.mutate(movie.imdbID)}
          />
        ))}
      </div>
      {!loading && favorites.length === 0 && <p>No favorites yet.</p>}
    </div>
  );
}
