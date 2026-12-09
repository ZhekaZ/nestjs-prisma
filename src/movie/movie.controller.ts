import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Param,
  Put,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import { MovieService } from './movie.service.js';
import { MovieRequestDto, MovieResponseDto } from './dto/movieRequestDto.js';
import { Movie } from '../generated/prisma/client.js';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Movie')
@Controller({
  path: 'movies',
})
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @ApiOperation({
    summary: 'Get movies',
    description: 'Get list of movies',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieve movies',
    type: [MovieResponseDto],
  })
  @Get()
  async findAll(): Promise<Movie[]> {
    return this.movieService.findAll();
  }

  @Post()
  create(@Body() dto: MovieRequestDto): Promise<Movie> {
    return this.movieService.create(dto);
  }

  @ApiParam({
    name: 'id',
    type: 'string',
    description: 'movie id',
  })
  @ApiOperation({
    summary: 'Get movie by ID',
    description: 'Get movie details',
  })
  @ApiOkResponse({ description: 'Successfully retrieve movie details' })
  @ApiNotFoundResponse({
    description: 'Movie not found',
    example: {
      status: HttpStatus.NOT_FOUND,
      message: 'Movie not found',
      timestamp: '2026-02-01T00:00:00.000Z',
      path: '/movie/123',
    },
  })
  @Get(':id')
  findById(
    @Param('id') id: string,
    @Query('year') year: number,
  ): Promise<Movie> {
    return this.movieService.findById(id);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: MovieRequestDto,
  ): Promise<boolean> {
    return this.movieService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<string> {
    return this.movieService.delete(id);
  }
}
