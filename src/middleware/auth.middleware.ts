import {
  HttpException,
  HttpStatus,
  Injectable,
  NestMiddleware,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service';
import { UserRequest } from '../User/user-request.interface';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly authService: AuthService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const token: string | undefined = req.headers.authorization;

    try {
      if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      const decodedToken = await this.authService.verifyToken(token);
      (req as UserRequest).user = decodedToken;
      next();
    } catch (error: any) {
      if (error instanceof HttpException) {
        throw new HttpException(
          'Error verifying token',
          HttpStatus.UNAUTHORIZED,
        );
      } else {
        return res.status(401).json({ message: 'Invalid token' });
      }
    }
  }
}

//@UseGuards(AuthGuard)
