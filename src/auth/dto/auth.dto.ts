import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AuthDto {
  @ApiProperty({
    description: 'Showed email',
    example: 'example@test.com',
  })
  @IsString({ message: 'Email should be string' })
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Email is incorrect' })
  email: string;

  @ApiProperty({
    description: 'Showed password',
    example: '123456',
    minLength: 6,
    maxLength: 128,
  })
  @IsString({ message: 'Password should be string' })
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password length is 6 minimum' })
  @MaxLength(50, { message: 'Password max length is 50' })
  password: string;
}

export class RegisterUserRequestDto extends AuthDto {
  @ApiProperty({
    description: 'Showed name',
    example: 'John Doe',
  })
  @IsString({ message: 'Name should be string' })
  @IsNotEmpty({ message: 'Name is required' })
  @MaxLength(50, { message: 'Name max length is 50' })
  name: string;
}

export class LoginUserRequestDto extends AuthDto {}

export class AuthResponse {
  @ApiProperty({
    description: 'JWT access token',
    example: 'vfdsklm54432vdsp23ovkdspfvop34l42lkm4...',
  })
  accessToken: string;
}
