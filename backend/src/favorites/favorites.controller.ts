import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { MovieSummaryDto } from './favorite.dto';

@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favorites: FavoritesService) {}

  @Get()
  async list() {
    return { favorites: await this.favorites.list() };
  }

  @Post()
  async add(@Body() movie: MovieSummaryDto) {
    await this.favorites.add(movie);
    return { ok: true };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.favorites.remove(id);
    return { ok: true };
  }
}
