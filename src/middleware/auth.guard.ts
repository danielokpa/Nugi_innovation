import { Injectable } from '@nestjs/common';
import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserRequest } from '../User/user-request.interface';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: UserRequest = context.switchToHttp().getRequest();
    const token = request.headers.authorization;

    if (!token) {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }

    try {
      const decodedToken = await this.authService.verifyToken(token);
      request['user'] = decodedToken;
      return true;
    } catch (error: any) {
      if (error instanceof HttpException) {
        throw new HttpException('Invalid token', HttpStatus.UNAUTHORIZED);
      } else {
        console.error('Error in AuthGuard.CanActivate: ', error);
        throw new Error('An unknown error occurred');
      }
    }
  }
}
