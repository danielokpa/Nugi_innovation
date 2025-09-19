import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createUser(userData: Prisma.UserCreateInput): Promise<any> {
    try {
      return this.prisma.user.create({ data: userData });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error(`Error creating user: ${error.message}`);
      } else if (error instanceof Error) {
        throw new Error('Error creating user: ' + error.message);
      } else {
        throw new Error('Unknown error creating user');
      }
    }
  }

  async getAllUsers() {
    try {
      return this.prisma.user.findMany();
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error('Error retrieving all users: ' + error.message);
      } else if (error instanceof Error) {
        throw new Error('Error retrieivng user: ' + error.message);
      } else {
        throw new Error('Unknown error retrieving user');
      }
    }
  }

  async getUserById(id: number) {
    try {
      return this.prisma.user.findUnique({ where: { id } });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error(`Error retrieving user by id: ${error.message}`);
      } else if (error instanceof Error) {
        throw new Error(`Error retrieving user by id: ${error.message}`);
      } else {
        throw new Error('Unknown error retrieving user by id');
      }
    }
  }

  async getUserByEmail(email: string) {
    try {
      return await this.prisma.user.findUnique({ where: { email } });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error(`Error retrieving user by email: ${error.message}`);
      } else if (error instanceof Error) {
        throw new Error(`Error retrieving user by email: ${error.message}`);
      } else {
        throw new Error('Unknown error retrieving user by email');
      }
    }
  }
  async getUserByUsername(username: string) {
    try {
      return this.prisma.user.findMany({ where: { fullname: username } });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error(`Error retrieving users by username: ${error.message}`);
      } else if (error instanceof Error) {
        throw new Error(`Error retrieving user by username: ${error.message}`);
      } else {
        throw new Error('Unknown error retrieving user by username');
      }
    }
  }

  async updateUserDetails(id: number, userUpdates: Prisma.UserUpdateInput) {
    try {
      return this.prisma.user.update({ where: { id }, data: userUpdates });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error(`Error updating user details: ${error.message}`);
      } else if (error instanceof Error) {
        throw new Error(`Error updating user details: ${error.message}`);
      } else {
        throw new Error('Unknown error updating user details');
      }
    }
  }

  async updateUserPassword(id: number, hashedPassword: string) {
    try {
      return this.prisma.user.update({
        where: { id },
        data: { password: hashedPassword },
      });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error(`Error updating user password: ${error.message}`);
      } else if (error instanceof Error) {
        throw new Error(`Error updating user password: ${error.message}`);
      } else {
        throw new Error('Unknown error updating user password');
      }
    }
  }

  async deleteUser(id: number) {
    try {
      return this.prisma.user.delete({ where: { id } });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error(`Error deleting user: ${error.message}`);
      } else if (error instanceof Error) {
        throw new Error(`Error deleting user: ${error.message}`);
      } else {
        throw new Error('Unknown error deleting user');
      }
    }
  }

  async updateLastLogin(id: number) {
    try {
      return this.prisma.user.update({
        where: { id },
        data: { lastLogin: new Date() },
      });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error(`Error updating user's last login: ${error.message}`);
      } else if (error instanceof Error) {
        throw new Error(`Error updating user's last login: ${error.message}`);
      } else {
        throw new Error("Unknown error updating user's last login");
      }
    }
  }

  async updateActiveStatus(id: number, status: boolean) {
    try {
      return this.prisma.user.update({
        where: { id },
        data: { isActive: status },
      });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new Error(
          `Error updating user's active status: ${error.message}`,
        );
      } else if (error instanceof Error) {
        throw new Error(
          `Error updating user's active status: ${error.message}`,
        );
      } else {
        throw new Error("Unknown error updating user's active status");
      }
    }
  }
}
