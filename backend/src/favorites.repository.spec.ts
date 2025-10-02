import { describe, it, expect, afterEach } from 'vitest';
import { MovieSummary } from './favorites/domain/favorites.repository';
import { InMemoryFavoritesRepository } from './persistence/favorites/in-memory-favorites.repository';
import { SqliteFavoritesRepository } from './persistence/favorites/sqlite-favorites.repository';
import fs from 'node:fs';

const sample: MovieSummary = { imdbID: 'tt123', Title: 'Test', Year: '2024', Poster: 'N/A' };

describe('InMemoryFavoritesRepository', () => {
  it('saves and lists favorites', async () => {
    const repo = new InMemoryFavoritesRepository();
    await repo.save(sample);
    const list = await repo.list();
    expect(list).toHaveLength(1);
    expect(list[0].imdbID).toBe(sample.imdbID);
  });
  it('removes favorites', async () => {
    const repo = new InMemoryFavoritesRepository();
    await repo.save(sample);
    await repo.remove(sample.imdbID);
    const list = await repo.list();
    expect(list).toHaveLength(0);
  });
});

describe('SqliteFavoritesRepository', () => {
  const dbFile = 'test-db.sqlite';
  afterEach(() => {
    if (fs.existsSync(dbFile)) fs.unlinkSync(dbFile);
  });
  it('persists favorites to disk', async () => {
    const repo = new SqliteFavoritesRepository(dbFile);
    await repo.save(sample);
    let list = await repo.list();
    expect(list).toHaveLength(1);
    // create new instance to ensure persistence
    const repo2 = new SqliteFavoritesRepository(dbFile);
    list = await repo2.list();
    expect(list).toHaveLength(1);
    expect(list[0].Title).toBe(sample.Title);
  });
  it('removes favorites', async () => {
    const repo = new SqliteFavoritesRepository(dbFile);
    await repo.save(sample);
    await repo.remove(sample.imdbID);
    const list = await repo.list();
    expect(list).toHaveLength(0);
  });
});
