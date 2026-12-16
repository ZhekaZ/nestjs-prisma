import { applyDecorators, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../guards/jwt.guard.js';
import { UserRole } from '../../generated/prisma/client.js';
import { RolesDecorator } from './roles.decorator.js';
import { RolesGuard } from '../guards/roles.guard.js';

export function AuthorizationDecorator(...roles: UserRole[]) {
  if (roles.length > 0) {
    return applyDecorators(
      RolesDecorator(...roles),
      UseGuards(JwtGuard, RolesGuard),
    );
  }

  return applyDecorators(UseGuards(JwtGuard));
}
