import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import {
  AuthResponse,
  LoginUserRequestDto,
  RegisterUserRequestDto,
} from './dto/auth.dto.js';
import type { Request, Response } from 'express';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { AuthorizationDecorator } from './decorators/authorization.decorator.js';
import { AuthorizedDecorator } from './decorators/authorized.decorator.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Registration user', description: 'Register user' })
  @ApiOkResponse({
    type: AuthResponse,
  })
  @ApiBadRequestResponse({
    description: 'Invalid payload',
  })
  @ApiConflictResponse({
    description: 'User with this email already exists',
  })
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(
    @Res({ passthrough: true }) res: Response,
    @Body() dto: RegisterUserRequestDto,
  ) {
    return await this.authService.register(res, dto);
  }

  @ApiOperation({ summary: 'Login user', description: 'Login user' })
  @ApiOkResponse({
    type: AuthResponse,
  })
  @ApiBadRequestResponse({
    description: 'Invalid payload',
  })
  @ApiNotFoundResponse({
    description: 'User not found',
  })
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Res({ passthrough: true }) res: Response,
    @Body() dto: LoginUserRequestDto,
  ) {
    return await this.authService.login(res, dto);
  }

  @ApiOkResponse({
    type: AuthResponse,
  })
  @ApiUnauthorizedResponse({
    description: 'Invalid refresh token',
  })
  @ApiOperation({ summary: 'Refresh user', description: 'Refresh user token' })
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    return await this.authService.refresh(req, res);
  }

  @ApiOperation({ summary: 'User logout', description: 'User exit' })
  @Get('logout')
  @HttpCode(HttpStatus.OK)
  async logout(@Res({ passthrough: true }) res: Response) {
    return await this.authService.logout(res);
  }

  @AuthorizationDecorator()
  @UseGuards(AuthGuard('jwt'))
  @Get('@me')
  @HttpCode(HttpStatus.OK)
  // async me(@AuthorizedDecorator() user: User) {
  async me(@AuthorizedDecorator('id') id: string) {
    return {id};
  }
}
