import { Module } from '@nestjs/common';
import { AuthGqlService } from './auth-gql.service.js';
import { AuthGqlResolver } from './auth-gql.resolver.js';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getJwtConfig } from '../common/config/jwt.config.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: getJwtConfig,
      inject: [ConfigService],
    }),
  ],
  providers: [AuthGqlResolver, AuthGqlService, JwtStrategy],
})
export class AuthGqlModule {}
