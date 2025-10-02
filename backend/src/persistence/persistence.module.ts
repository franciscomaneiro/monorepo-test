import { Module } from '@nestjs/common';
import { FAVORITES_REPOSITORY, FavoritesRepository } from '../favorites/domain/favorites.repository';
import { InMemoryFavoritesRepository } from './favorites/in-memory-favorites.repository';
import { SqliteFavoritesRepository } from './favorites/sqlite-favorites.repository';

@Module({
  providers: [
    {
      provide: FAVORITES_REPOSITORY,
      useFactory: () => {
        const mode = process.env.PERSISTENCE || 'memory';
        return mode === 'sqlite'
          ? new SqliteFavoritesRepository(process.env.SQLITE_PATH || 'data.sqlite')
          : new InMemoryFavoritesRepository();
      },
    },
  ],
  exports: [FAVORITES_REPOSITORY],
})
export class PersistenceModule {}
