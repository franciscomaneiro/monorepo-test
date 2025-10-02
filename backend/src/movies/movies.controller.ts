import { Controller, Get, Query } from '@nestjs/common';
import { MoviesService } from './movies.service';

@Controller('movies')
export class MoviesController {
  constructor(private readonly movies: MoviesService) {}

  @Get()
  search(@Query('q') q = '', @Query('page') page?: string) {
    return this.movies.search(q, page);
  }
}
