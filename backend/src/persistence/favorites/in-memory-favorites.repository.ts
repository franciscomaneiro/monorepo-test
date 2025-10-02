import { FavoritesRepository, MovieSummary } from '../../favorites/domain/favorites.repository';

export class InMemoryFavoritesRepository implements FavoritesRepository {
  private store = new Map<string, MovieSummary>();
  async list(): Promise<MovieSummary[]> {
    return Array.from(this.store.values());
  }
  async save(movie: MovieSummary): Promise<void> {
    this.store.set(movie.imdbID, movie);
  }
  async remove(id: string): Promise<void> {
    this.store.delete(id);
  }
}
