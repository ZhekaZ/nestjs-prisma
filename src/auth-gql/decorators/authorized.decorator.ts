import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { UserGql } from '../../generated/prisma/client.js';
import { GqlExecutionContext } from '@nestjs/graphql';

export const AuthorizedDecorator = createParamDecorator(
  (data: keyof UserGql, context: ExecutionContext) => {
    const ctx = GqlExecutionContext.create(context);

    const request = ctx.getContext().req;
    const user = request.user as UserGql;

    return data && user ? user[data] : user;
  },
);
