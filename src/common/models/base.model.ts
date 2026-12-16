import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType({
  description: 'base model',
  isAbstract: true,
})
export class BaseModel {
  @Field(() => ID)
  id: string;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
