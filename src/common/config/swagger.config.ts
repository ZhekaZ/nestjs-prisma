import { DocumentBuilder } from '@nestjs/swagger';

export const getSwaggerConfig = () =>
  new DocumentBuilder()
    .setTitle('Swagger API')
    .setDescription('API documentation for Nest course')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
