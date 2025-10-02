import { describe, it, expect } from 'vitest';
import { Test } from '@nestjs/testing';
import { FavoritesService } from './favorites.service';
import { InMemoryFavoritesRepository } from '../persistence/favorites/in-memory-favorites.repository';
import { FAVORITES_REPOSITORY } from './domain/favorites.repository';

describe('FavoritesService', () => {
  it('adds and lists favorites', async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        FavoritesService,
        { provide: FAVORITES_REPOSITORY, useClass: InMemoryFavoritesRepository },
      ],
    }).compile();

    const service = moduleRef.get(FavoritesService);
    await service.add({ imdbID: 'tt1', Title: 'Movie', Year: '2024', Poster: 'N/A' });
    const list = await service.list();
    expect(list).toHaveLength(1);
  });
});
