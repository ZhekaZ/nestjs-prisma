import { Body, Controller, Post } from '@nestjs/common';
import { ActorService } from './actor.service.js';
import { ActorDto } from './dto/actor.dto.js';
import { Actor } from '../generated/prisma/client.js';

@Controller('actors')
export class ActorController {
  constructor(private readonly actorService: ActorService) {}

  @Post()
  create(@Body() dto: ActorDto): Promise<Actor> {
    return this.actorService.create(dto);
  }
}
