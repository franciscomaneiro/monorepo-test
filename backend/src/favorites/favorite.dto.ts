import { IsString } from 'class-validator';

export class MovieSummaryDto {
  @IsString() imdbID!: string;
  @IsString() Title!: string;
  @IsString() Year!: string;
  @IsString() Poster!: string;
}
