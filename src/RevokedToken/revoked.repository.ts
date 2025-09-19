import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class RevokedTokenRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createRevoked(token: string): Promise<any> {
    try {
      const tokenData: Prisma.RevokedtokenCreateInput = {
        token: token,
      };
      const revoked = await this.prisma.revokedtoken.create({
        data: tokenData,
      });
      return revoked;
    } catch (error: any) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error(`Error creating revoked token: ${error.message}`);
      } else if (error instanceof Error) {
        throw new Error(`Error creating revoked token: ${error.message}`);
      } else {
        throw new Error('Unknown error revoking token');
      }
    }
  }

  async findRevoked(token: string): Promise<any> {
    try {
      return await this.prisma.revokedtoken.findUnique({
        where: { token },
      });
      // return revoked;
    } catch (error: unknown) {
      if (error instanceof Error) {
        throw new Error(`Error finding revoked token: ${error.message}`);
      } else {
        throw new Error('Unknown error finding revoked token');
      }
    }
  }
}
