import { Controller } from '@nestjs/common';
import { ArtistService } from './artist.service.js';

@Controller('artist')
export class ArtistController {
  constructor(private readonly artistService: ArtistService) {}
}
