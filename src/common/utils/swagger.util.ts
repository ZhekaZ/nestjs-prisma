import type { INestApplication } from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';
import { MovieModule } from '../../movie/movie.module.js';
import { getSwaggerConfig } from '../config/swagger.config.js';

export function setupSwagger(app: INestApplication) {
  const config = getSwaggerConfig();

  const document = SwaggerModule.createDocument(
    app,
    config,
    //   {
    //   include: [MovieModule],
    //   // extraModels: [MovieResponseDto],
    //   // deepScanRoutes: true,
    //   operationIdFactory: (controllerKey, methodKey) =>
    //     controllerKey + '-' + methodKey,
    // }
  );

  SwaggerModule.setup('docs', app, document, {
    jsonDocumentUrl: '/swagger.json',
    yamlDocumentUrl: '/swagger.yaml',
    customSiteTitle: 'Nest Course API docs',
  });
}
