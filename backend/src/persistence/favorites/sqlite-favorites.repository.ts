import Database from 'better-sqlite3';
import { FavoritesRepository, MovieSummary } from '../../favorites/domain/favorites.repository';

export class SqliteFavoritesRepository implements FavoritesRepository {
  private db: Database.Database;
  private insertStmt: Database.Statement;
  private deleteStmt: Database.Statement;
  private listStmt: Database.Statement;

  constructor(path = 'data.sqlite') {
    this.db = new Database(path);
    this.db.pragma('journal_mode = WAL');
    this.db.exec(`CREATE TABLE IF NOT EXISTS favorites (
      imdbID TEXT PRIMARY KEY,
      Title TEXT NOT NULL,
      Year TEXT NOT NULL,
      Poster TEXT NOT NULL
    );`);
    this.insertStmt = this.db.prepare(`INSERT OR REPLACE INTO favorites (imdbID, Title, Year, Poster) VALUES (@imdbID, @Title, @Year, @Poster)`);
    this.deleteStmt = this.db.prepare(`DELETE FROM favorites WHERE imdbID = ?`);
    this.listStmt = this.db.prepare(`SELECT imdbID, Title, Year, Poster FROM favorites ORDER BY rowid DESC`);
  }

  async list(): Promise<MovieSummary[]> {
    return this.listStmt.all() as MovieSummary[];
  }
  async save(movie: MovieSummary): Promise<void> {
    // better-sqlite3 named parameters require a plain object (no class prototype)
    this.insertStmt.run({
      imdbID: movie.imdbID,
      Title: movie.Title,
      Year: movie.Year,
      Poster: movie.Poster,
    });
  }
  async remove(id: string): Promise<void> {
    this.deleteStmt.run(id);
  }
}
