import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import type { GqlContextType } from '@nestjs/graphql';
import { map, Observable } from 'rxjs';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> | Promise<Observable<any>> {
    // GraphQL has its own response format, so only HTTP responses are wrapped
    if (context.getType<GqlContextType>() === 'graphql') {
      return next.handle();
    }

    return next.handle().pipe(map((data) => ({ status: 'OK', data })));
  }
}
