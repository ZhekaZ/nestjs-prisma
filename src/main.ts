import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ResponseInterceptor } from './common/interceptors/response.interceptor.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter.js';
import cookieParser from 'cookie-parser';
import { setupSwagger } from './common/utils/swagger.util.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.use(cookieParser());

  app.useGlobalPipes(new ValidationPipe());

  app.useGlobalInterceptors(new ResponseInterceptor());

  app.useGlobalFilters(new AllExceptionsFilter(app.get(ConfigService)));

  setupSwagger(app);

  const origin = process.env.PORT ?? 3000;

  // app.enableCors({
  //   origin,
  //   credentials: true,
  // });

  await app.listen(origin);
}

await bootstrap();
