import { Context, Resolver, Args, Mutation } from '@nestjs/graphql';
import { AuthGqlService } from './auth-gql.service.js';
import type { GqlContext } from '../common/interfaces/gql-context.interface.js';
import { AuthModel } from './models/auth.model.js';
import { LoginUserInput, RegisterUserInput } from './inputs/auth.input.js';

@Resolver()
export class AuthGqlResolver {
  constructor(private readonly authGqlService: AuthGqlService) {}

  @Mutation(() => AuthModel)
  async register(
    @Context() context: GqlContext,
    @Args('data') input: RegisterUserInput,
  ): Promise<AuthModel> {
    return this.authGqlService.register(context.res, input);
  }

  @Mutation(() => AuthModel)
  async login(
    @Context() context: GqlContext,
    @Args('data') input: LoginUserInput,
  ): Promise<AuthModel> {
    return this.authGqlService.login(context.res, input);
  }

  @Mutation(() => AuthModel)
  async refresh(@Context() context: GqlContext) {
    return this.authGqlService.refresh(context.req, context.res);
  }

  @Mutation(() => Boolean)
  async logout(@Context() context: GqlContext) {
    return this.authGqlService.logout(context.res);
  }
}
