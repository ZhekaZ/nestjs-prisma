import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { isDev } from '../utils/is-dev.util.js';
import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';

export async function getGraphQLConfig(
  configService: ConfigService,
): Promise<ApolloDriverConfig> {
  const dev = isDev(configService);

  return {
    driver: ApolloDriver,
    autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
    sortSchema: true,
    playground: false,
    plugins: dev
      ? [ApolloServerPluginLandingPageLocalDefault({ includeCookies: true })]
      : [],
    includeStacktraceInErrorResponses: dev,
    context: ({ req, res }: { req: Request; res: Response }) => ({ req, res }),
  };
}
