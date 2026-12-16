import { Module } from '@nestjs/common';
import { UserGqlService } from './user-gql.service.js';
import { UserGqlResolver } from './user-gql.resolver.js';

@Module({
  providers: [UserGqlResolver, UserGqlService],
})
export class UserGqlModule {}
