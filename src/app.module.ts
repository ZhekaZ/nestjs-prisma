import { type MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MovieModule } from './movie/movie.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ReviewModule } from './review/review.module.js';
import { ActorModule } from './actor/actor.module.js';
import { PrismaModule } from './common/prisma/prisma.module.js';
import { LoggerMiddlewares } from './common/middlewares/logger.middlewares.js';
import { AuthModule } from './auth/auth.module.js';
import { GraphQLModule } from '@nestjs/graphql';
import { getGraphQLConfig } from './common/config/graphql.config.js';
import { ApolloDriver } from '@nestjs/apollo';
import { AuthGqlModule } from './auth-gql/auth-gql.module.js';
import { UserGqlModule } from './user-gql/user-gql.module.js';
import { ChatModule } from './chat/chat.module.js';
import { ArtistModule } from './artist/artist.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    GraphQLModule.forRootAsync({
      driver: ApolloDriver,
      imports: [ConfigModule],
      useFactory: getGraphQLConfig,
      inject: [ConfigService],
    }),
    PrismaModule,

    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    // ObserveModule.forRoot({
    //   appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
    //   appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
    //   serviceId: 'nestjs',
    // }),

    MovieModule,
    ReviewModule,
    ActorModule,
    AuthModule,
    AuthGqlModule,
    UserGqlModule,
    ChatModule,
    ArtistModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): any {
    consumer.apply(LoggerMiddlewares).forRoutes('*');
  }
}
