import { Body, Controller, Post } from '@nestjs/common';
import { ReviewService } from './review.service.js';
import { ReviewDto } from './dto/review.dto.js';
import { Review } from '../generated/prisma/client.js';

@Controller('reviews')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post()
  create(@Body() dto: ReviewDto): Promise<Review> {
    return this.reviewService.create(dto);
  }
}
