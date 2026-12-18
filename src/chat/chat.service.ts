import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service.js';
import { SendMessageDto } from './dto/message.dto.js';

@Injectable()
export class ChatService {
  constructor(private readonly prismaService: PrismaService) {}

  async sendMessage(dto: SendMessageDto): Promise<any> {
    const { text } = dto;

    return await this.prismaService.message.create({ data: { text } });
  }
}
