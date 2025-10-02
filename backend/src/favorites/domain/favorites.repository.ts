export interface MovieSummary {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

export interface FavoritesRepository {
  list(): Promise<MovieSummary[]>;
  save(movie: MovieSummary): Promise<void>;
  remove(id: string): Promise<void>;
}

export const FAVORITES_REPOSITORY = Symbol('FAVORITES_REPOSITORY');
