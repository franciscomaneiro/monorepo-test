import { Injectable } from '@nestjs/common';

export interface MovieSummary {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

@Injectable()
export class MoviesService {
  private readonly apiKey = process.env.OMDB_API_KEY || 'demo';

  async search(q: string, page?: string) {
    if (!q) return { results: [] };
    const url = new URL('https://www.omdbapi.com/');
    url.searchParams.set('apikey', this.apiKey);
    url.searchParams.set('s', q);
    if (page) url.searchParams.set('page', page);
    const r = await fetch(url);
    const json: any = await r.json();
    if (json.Response === 'False') return { results: [], total: 0 };
    return {
      results: (json.Search || []).map((item: any) => ({
        imdbID: item.imdbID,
        Title: item.Title,
        Year: item.Year,
        Poster: item.Poster,
      })),
      total: Number(json.totalResults) || json.Search?.length || 0,
    };
  }
}
