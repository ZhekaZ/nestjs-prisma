import { Field, ObjectType, registerEnumType } from '@nestjs/graphql';
import { UserGql, UserRole } from '../../generated/prisma/client.js';
import { BaseModel } from '../../common/models/base.model.js';

registerEnumType(UserRole, {
  name: 'UserRole',
});

@ObjectType({
  description: 'user model',
})
export class UserGqlModel extends BaseModel implements UserGql {
  @Field(() => String, {
    nullable: true,
    defaultValue: 'John',
    description: 'Name of user',
  })
  name: string;

  @Field(() => String, {
    nullable: false,
    description: 'Email of user',
  })
  email: string;

  @Field(() => String, {
    nullable: false,
    description: 'Password of user',
  })
  password: string;

  @Field(() => UserRole, {
    nullable: false,
    description: 'Role of user',
  })
  role: UserRole;
}
