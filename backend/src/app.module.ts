import { Module } from '@nestjs/common';
import { FavoritesModule } from './favorites/favorites.module';
import { MoviesModule } from './movies/movies.module';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import { PersistenceModule } from './persistence/persistence.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        PORT: Joi.number().default(4000),
        OMDB_API_KEY: Joi.string().default('demo'),
        PERSISTENCE: Joi.string().valid('memory', 'sqlite').default('memory'),
        SQLITE_PATH: Joi.string().default('data.sqlite'),
      }),
    }),
    PersistenceModule,
    FavoritesModule,
    MoviesModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
