import {
  ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { GqlContextType } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';
import { isDev } from '../utils/is-dev.util.js';
import { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  constructor(private readonly configService: ConfigService) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();

    const response = ctx.getResponse() as Response;

    const status =
      exception instanceof HttpException ? exception.getStatus() : 500;

    let message: string | string[] = 'Internal Server Error';

    if (exception instanceof HttpException) {
      const body = exception.getResponse();
      message =
        typeof body === 'object' && body !== null && 'message' in body
          ? (body.message as string | string[])
          : exception.message;
    }

    const isGraphQL = host.getType<GqlContextType>() === 'graphql';

    if (status >= 500) {
      this.logger.error(
        message,
        exception instanceof Error ? exception.stack : undefined,
      );
    } else if (isGraphQL) {
      this.logger.warn(`${status} GraphQL - ${message}`);
    } else {
      const { method, url } = ctx.getRequest();
      this.logger.warn(`${status} ${method} ${url} - ${message}`);
    }

    // GraphQL has no HTTP response to write to: Apollo formats the returned error
    if (isGraphQL) {
      // Unexpected errors may expose internals, so their text stays in development
      if (exception instanceof HttpException || isDev(this.configService)) {
        return exception;
      }

      return new GraphQLError(message as string, {
        extensions: { code: 'INTERNAL_SERVER_ERROR' },
      });
    }

    response.status(status).json({
      status,
      message,
      timestamp: new Date().toISOString(),
      path: ctx.getRequest().url,
    });
  }
}
