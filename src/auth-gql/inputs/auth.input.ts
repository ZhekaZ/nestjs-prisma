import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class AuthInput {
  // @ApiProperty({
  //   description: 'Showed email',
  //   example: 'example@test.com',
  // })
  @Field(() => String)
  @IsString({ message: 'Email should be string' })
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Email is incorrect' })
  email: string;

  // @ApiProperty({
  //   description: 'Showed password',
  //   example: '123456',
  //   minLength: 6,
  //   maxLength: 128,
  // })
  @Field(() => String)
  @IsString({ message: 'Password should be string' })
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password length is 6 minimum' })
  @MaxLength(50, { message: 'Password max length is 50' })
  password: string;
}

@InputType()
export class RegisterUserInput extends AuthInput {
  // @ApiProperty({
  //   description: 'Showed name',
  //   example: 'John Doe',
  // })
  @Field(() => String)
  @IsString({ message: 'Name should be string' })
  @IsNotEmpty({ message: 'Name is required' })
  @MaxLength(50, { message: 'Name max length is 50' })
  name: string;
}

@InputType()
export class LoginUserInput extends AuthInput {}

export class AuthResponse {
  @ApiProperty({
    description: 'JWT access token',
    example: 'vfdsklm54432vdsp23ovkdspfvop34l42lkm4...',
  })
  accessToken: string;
}
