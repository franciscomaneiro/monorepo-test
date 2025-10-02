export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE || "http://localhost:1000";

export interface MovieSummary {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

export async function searchMovies(q: string, page: number) {
  const url = new URL(API_BASE + "/movies");
  url.searchParams.set("q", q);
  url.searchParams.set("page", String(page));
  const r = await fetch(url.toString());
  const json = await r.json();
  const raw = (json.results || []) as MovieSummary[];
  const seen = new Set<string>();
  const unique: MovieSummary[] = [];
  for (const m of raw) {
    if (!seen.has(m.imdbID)) {
      seen.add(m.imdbID);
      unique.push(m);
    }
  }
  return { results: unique, total: json.total as number };
}

export async function listFavorites() {
  const r = await fetch(API_BASE + "/favorites");
  console.log(API_BASE + "/favorites", r.status);
  const data = (await r.json()).favorites as MovieSummary[];
  const seen = new Set<string>();
  const unique: MovieSummary[] = [];
  for (const m of data) {
    if (!seen.has(m.imdbID)) {
      seen.add(m.imdbID);
      unique.push(m);
    }
  }
  return unique;
}

export async function addFavorite(movie: MovieSummary) {
  await fetch(API_BASE + "/favorites", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie),
  });
}

export async function removeFavorite(id: string) {
  await fetch(API_BASE + "/favorites/" + id, { method: "DELETE" });
}
