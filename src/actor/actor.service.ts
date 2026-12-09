import { Injectable } from '@nestjs/common';
import { ActorDto } from './dto/actor.dto.js';
import { PrismaService } from '../common/prisma/prisma.service.js';
import { Actor } from '../generated/prisma/client.js';

@Injectable()
export class ActorService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: ActorDto): Promise<Actor> {
    const { name } = dto;

    return await this.prismaService.actor.create({ data: { name } });
  }
}
