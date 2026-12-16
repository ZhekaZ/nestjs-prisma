import { Resolver, Query } from '@nestjs/graphql';
import { UserGqlService } from './user-gql.service.js';
import { UserGqlModel } from './models/user-gql.model.js';
import { AuthorizationDecorator } from '../auth-gql/decorators/authorization.decorator.js';
import { AuthorizedDecorator } from '../auth-gql/decorators/authorized.decorator.js';
import { type UserGql, UserRole } from '../generated/prisma/client.js';

@Resolver()
export class UserGqlResolver {
  constructor(private readonly userGqlService: UserGqlService) {}

  @AuthorizationDecorator()
  @Query(() => UserGqlModel)
  getMe(@AuthorizedDecorator() user: UserGql) {
    return user;
  }

  @AuthorizationDecorator(UserRole.ADMIN)
  @Query(() => [UserGqlModel], { name: 'getAllUsers' })
  async getUsers() {
    return this.userGqlService.findAll();
  }
}
