import { UserRole } from '../../generated/prisma/client.js';
import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';

export const RolesDecorator = (...roles: UserRole[]) =>
  SetMetadata(ROLES_KEY, roles);
