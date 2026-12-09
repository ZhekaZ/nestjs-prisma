import { Injectable, NotFoundException } from '@nestjs/common';
import { MovieRequestDto } from './dto/movieRequestDto.js';
import { PrismaService } from '../common/prisma/prisma.service.js';
import { Movie } from '../generated/prisma/client.js';

@Injectable()
export class MovieService {
  constructor(private readonly prismaService: PrismaService) {}

  async findAll(): Promise<Movie[]> {
    return await this.prismaService.movie.findMany({
      where: { isAvailable: true },
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        // id: true,
        // title: true,

        actors: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async findById(id: string): Promise<Movie> {
    const movie = await this.prismaService.movie.findUnique({
      where: { id },
      include: { actors: true, poster: true, reviews: true },
    });

    if (!movie || !movie.isAvailable) {
      throw new NotFoundException(`Movie with id ${id} not found`);
    }

    return movie;
  }

  async create(dto: MovieRequestDto): Promise<Movie> {
    const { title, releaseYear, actorIds, imageUrl } = dto;

    const actors = await this.prismaService.actor.findMany({
      where: { id: { in: actorIds } },
    });

    if (!actors || !actors.length)
      throw new NotFoundException(`Actors not found`);

    return this.prismaService.movie.create({
      data: {
        title,
        releaseYear,
        poster: imageUrl ? { create: { url: imageUrl } } : undefined,
        actors: {
          connect: actors.map((actor) => ({ id: actor.id })),
        },
      },
    });
  }

  async update(id: string, dto: MovieRequestDto): Promise<boolean> {
    const movie = await this.findById(id);

    Object.assign(movie, dto);

    const { title, releaseYear, actorIds, imageUrl } = dto;

    const actors = await this.prismaService.actor.findMany({
      where: { id: { in: actorIds } },
    });

    await this.prismaService.movie.update({
      where: {
        id,
      },
      data: {
        title,
        releaseYear,
        poster: imageUrl ? { create: { url: imageUrl } } : undefined,
        actors: {
          connect: actors.map((actor) => ({ id: actor.id })),
        },
      },
    });

    return true;
  }

  async delete(id: string): Promise<string> {
    const movie = await this.findById(id);

    if (!movie) {
      throw new NotFoundException(`Movie with id ${id} not found`);
    }

    await this.prismaService.movie.delete({ where: { id: movie.id } });

    return id;
  }
}
