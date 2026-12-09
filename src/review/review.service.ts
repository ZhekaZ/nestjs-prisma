import { Injectable } from '@nestjs/common';
import { ReviewDto } from './dto/review.dto.js';
import { PrismaService } from '../common/prisma/prisma.service.js';
import { Review } from '../generated/prisma/client.js';

@Injectable()
export class ReviewService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(reviewDto: ReviewDto): Promise<Review> {
    const { text, rating, movieId } = reviewDto;

    return await this.prismaService.review.create({
      data: { text, rating, movie: { connect: { id: movieId } } },
    });
  }
}
