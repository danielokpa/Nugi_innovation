import { Injectable } from '@nestjs/common';
import { UserRepository } from '../User/user.repository';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { RevokedTokenRepository } from '../RevokedToken/revoked.repository';


@Injectable()
export class Auth_tService {
    constructor(private readonly userRepository: UserRepository, private readonly revokedTokenRepository: RevokedTokenRepository) {}

  async login(email: string, password: string) {
    try {
      if (!email || !password) {
        throw new Error('All fields are required');
      }

      //verify email
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        throw new Error('Invalid email address');
      }

      const user = await this.userRepository.getUserByEmail(email);
      if (!user) {
        throw new Error('User not found');
      }

      const isValidPassword: boolean = await bcrypt.compare(
        password,
        user.password,
      );
      if (!isValidPassword) {
        throw new Error('Incorrect password');
      }

      //generate token
      if (!process.env.SECRET_KEY) {
        throw new Error('Secret key environment not set');
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.roleId },
        process.env.SECRET_KEY,
        {
          expiresIn: '1h',
        },
      );

      //update user's last login
      await this.userRepository.updateLastLogin(user.id);

      //update active status
      if (user.isActive === false) {
        const activeStatus: boolean = true;
        await this.userRepository.updateActiveStatus(user.id, activeStatus);
      }

      return token;
    } catch (error: any) {
      if (error instanceof Error) {
        console.error('Error logging user in: ', error);
        throw new Error(`Error logging in user: ${error.message}`);
      } else {
        throw new Error('An unknown error occurred');
      }
    }
  }


    async create(token: string | undefined): Promise<any> {
        try {
            if (!token) {
                throw new Error('No token provided');
            }
            const revoked = await this.revokedTokenRepository.createRevoked(token);
            return revoked;
            } catch (error: any) {
            if (error instanceof Error) {
                console.error('Error revoking token' + error.message);
                throw new Error('Error revoking token' + error.message);
            } else {
                throw new Error('Error revoking token');
            }
        }
    }
}