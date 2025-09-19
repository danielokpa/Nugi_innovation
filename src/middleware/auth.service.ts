import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RevokedTokenService } from '../RevokedToken/revoked.service';
import * as jwt from 'jsonwebtoken';
import * as dotenv from 'dotenv';
import * as util from 'util';
dotenv.config();

@Injectable()
export class AuthService {
    constructor(private revokedTokenService: RevokedTokenService) {}
  private secretKey: string | undefined = process.env.SECRET_KEY;

  async verifyToken(token: string) {
    try {
      if (!this.secretKey) {
        throw new Error('Secret key environment not set');
      }
      const revoked = await this.revokedTokenService.findRevoked(token);
      console.log('Revoked: ', revoked);
      console.log('Revoked token: ', revoked.token);
      if (revoked.token == token) {
        throw new UnauthorizedException('Access denied!!!...User already logged out');
      }
      const jwtVerify = util.promisify<string, string>(jwt.verify);
      return jwtVerify(token, this.secretKey);
    } catch (error: any) {
      if (error instanceof jwt.JsonWebTokenError) {
        throw new Error('Error verifying token' + error.message);
      } else if (error instanceof Error) {
        throw new Error('Error verifying token');
      } else {
        throw new Error('An unknown error occurred');
      }
    }
  }
}
