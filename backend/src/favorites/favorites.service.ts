import { Inject, Injectable } from '@nestjs/common';
import { FavoritesRepository, MovieSummary, FAVORITES_REPOSITORY } from './domain/favorites.repository';

@Injectable()
export class FavoritesService {
  constructor(@Inject(FAVORITES_REPOSITORY) private repo: FavoritesRepository) {}
  list() {
    return this.repo.list();
  }
  add(movie: MovieSummary) {
    return this.repo.save(movie);
  }
  remove(id: string) {
    return this.repo.remove(id);
  }
}
