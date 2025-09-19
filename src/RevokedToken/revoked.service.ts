import { Injectable } from '@nestjs/common';
import { RevokedTokenRepository } from './revoked.repository';
// import { Prisma } from "@prisma/client";

@Injectable()
export class RevokedTokenService {
  constructor(
    private readonly revokedTokenRepository: RevokedTokenRepository,
  ) {}


  async findRevoked(token: string) {
    try {
      if (!token) {
        throw new Error('No token provided');
      }
      const revoked = await this.revokedTokenRepository.findRevoked(token);
      if (!revoked) {
        return 'Token not found'
      }
      return revoked;
    } catch (error: any) {
      if (error instanceof Error) {
        throw new Error(`Error finding revoked token: ${error.message}`);
      } else {
        throw new Error('Error finding revoked token');
      }
    }
  }
}
