import { createParamDecorator, ExecutionContext } from '@nestjs/common';
// import { User } from '../../generated/prisma/client.js';
import type { User } from '../../generated/prisma/client.js';
import type { Request } from 'express';

export const AuthorizedDecorator = createParamDecorator(
  (data: keyof User, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest() as Request;

    const user = request.user;

    // @ts-ignore
    return data && user ? user[data] : user;
  },
);
