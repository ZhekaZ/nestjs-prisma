import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service.js';

@Injectable()
export class UserGqlService {
  constructor(private readonly prismaService: PrismaService) {}

  async findAll() {
    return await this.prismaService.userGql.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
