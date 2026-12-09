import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  IsUUID,
  Max,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class MovieRequestDto {
  @ApiProperty({
    description: 'Movie name',
    example: 'Movie name',
  })
  title: string;

  @ApiProperty({
    description: 'Release year',
    example: 1999,
    type: Number,
  })
  releaseYear: number;

  @ApiPropertyOptional({
    description: 'Poster link',
    example: 'https://storage.example.com/poster/123.jpg',
    type: String,
  })
  poster?: string;

  @ApiProperty({
    description: 'IDs of actors',
    example: ['123', '234'],
    type: [String],
  })
  actorIds: string[];

  // @IsNotEmpty()
  // @IsString()
  // title: string;
  //
  // @IsNotEmpty()
  // @IsInt()
  // @Min(1888)
  // @Max(new Date().getFullYear())
  // releaseYear: number;
  //
  @IsString()
  imageUrl: string;
  //
  // @IsArray()
  // @IsUUID('4', { each: true })
  // actorIds: string[];
}

export class MovieResponseDto {
  @ApiProperty({
    description: 'ID of movie',
    example: '123456',
    type: String,
  })
  id: string;

  @ApiProperty({
    description: 'Name of movie',
    example: 'Some movie',
    type: String,
  })
  title: string;
}
