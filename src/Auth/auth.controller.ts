import {
  Controller,
  Post,
  Body,
  HttpStatus,
  HttpException,
  UseGuards,
  Res,
  Req
} from '@nestjs/common';
import { Auth_Service } from './auth.service';
import { loginDto } from './auth.dto';
import { AuthGuard } from '../middleware/auth.guard';
import type { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: Auth_Service) {}

    
  @Post('login')
  async login(@Res() res: Response, @Body() loginData: loginDto) {
    try {
      const token = await this.authService.login(
        loginData.email,
        loginData.password,
      );
      return res.status(HttpStatus.OK).json({ success: true, message: 'User successfully logged in!!', token });
    } catch (error: any) {
      if (error instanceof HttpException) {
        console.error('Error logging in user: ', error);
        throw new HttpException(
          error.message,
          HttpStatus.BAD_REQUEST,
        );
      } else if (error instanceof Error) {
        console.error('Error logging in user: ', error);
        throw new HttpException(
          error.message,
          HttpStatus.BAD_REQUEST,
        );
      } else {
        throw new HttpException(
          'An unknown error occurred',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }
  }


  @Post('logout')
  @UseGuards(AuthGuard)
  async logout(@Req() req: Request, @Res() res: Response): Promise<any> {
      const token: string | undefined = req.headers.authorization;
      console.log('Token: ', token);

      await this.authService.create(token);
      return res.status(HttpStatus.OK).json({ success: true, message: 'Logout successful!!', token });
  } catch (error: any) {
      if (error instanceof Error) {
          throw new Error(`Failed to logout: ${error.message}`);
      } else {
          throw new Error('Error logging out');
      }
  }
}