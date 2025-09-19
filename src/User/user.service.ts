import { Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { createUserDto, updateUserDto } from './userdto';
import * as bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
dotenv.config();

interface PasswordData {
  current: string;
  new: string;
}

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(userData: createUserDto): Promise<any> {
    if (!userData) {
      throw new Error('User data is required');
    }

    //verify email format
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(userData.email)) {
      throw new Error('Invalid email address');
    }

    //hash password
    const hashedPassword: string = await bcrypt.hash(userData.password, 12);
    userData.password = hashedPassword;

    return this.userRepository.createUser(userData);
  }
  catch(error: any) {
    if (error instanceof Error) {
      console.error('Error creating user: ', error);
      throw new Error(`Error creating user: ${error.message}`);
    } else {
      throw new Error('An unknown error occurred');
    }
  }


  async getAllUsers() {
    try {
      const users = await this.userRepository.getAllUsers();
      if (!users || users.length === 0) {
        throw new Error('No users found');
      }
      return users;
    } catch (error: any) {
      if (error instanceof Error) {
        console.error('Error retrieving all users: ', error);
        throw new Error(`Error retrieving all users: ${error.message}`);
      } else {
        throw new Error('An unknown error occurred');
      }
    }
  }

  async getUserById(id: number) {
    try {
      if (!id) {
        throw new Error('Id is required');
      }

      const user = await this.userRepository.getUserById(id);
      if (!user) {
        throw new Error('User not found');
      }

      return user;
    } catch (error: any) {
      if (error instanceof Error) {
        console.error('Error retrieving user by id: ', error);
        throw new Error(`Error retrieving user by id: ${error.message}`);
      } else {
        throw new Error('An unknown error occurred');
      }
    }
  }

  async getUserByUsername(username: string) {
    try {
      if (!username) {
        throw new Error('Username is required');
      }

      const users = await this.userRepository.getUserByUsername(username);
      if (!users || users.length === 0) {
        throw new Error('No user found');
      }

      return users;
    } catch (error: any) {
      if (error instanceof Error) {
        console.error('Error retireving users by username: ', error);
        throw new Error(`Error retrieving users by username: ${error.message}`);
      } else {
        throw new Error('An unknown error occurred');
      }
    }
  }

  async updateUserDetails(id: number, userData: updateUserDto) {
    try {
      if (!userData) {
        throw new Error('User data is required');
      }

      const update = await this.userRepository.updateUserDetails(id, userData);
      if (!update) {
        throw new Error('Update not successful');
      }

      return update;
    } catch (error: any) {
      if (error instanceof Error) {
        console.error('Error updating user details: ', error);
        throw new Error(`Error updating user details: ${error.message}`);
      } else {
        throw new Error('An unknown error occurred');
      }
    }
  }

  async updateUserPassword(id: number, passwordData: PasswordData) {
    try {
      if (!id) {
        throw new Error('Id is required');
      }

      if (!passwordData) {
        throw new Error('All fields are required');
      }

      const user = await this.getUserById(id);
      if (!user) {
        throw new Error('User not found');
      }

      //compare passwords
      const isValidPassword = await bcrypt.compare(
        passwordData.current,
        user.password,
      );
      if (!isValidPassword) {
        throw new Error('Incorrect password entered');
      }
      const newPassword = await bcrypt.hash(passwordData.new, 12);
      const update = await this.userRepository.updateUserPassword(
        id,
        newPassword,
      );
      if (!update) {
        throw new Error('Password update not completed');
      }

      return update;
    } catch (error: any) {
      if (error instanceof Error) {
        console.error('Error updating user password: ', error);
        throw new Error(`Error updating user password: ${error.message}`);
      } else {
        throw new Error('An unknown error occurred');
      }
    }
  }

  async deleteUser(id: number) {
    try {
      if (!id) {
        throw new Error('Id is required');
      }

      const deleted = await this.userRepository.deleteUser(id);
      if (!deleted) {
        throw new Error('No user deleted');
      }

      return deleted;
    } catch (error: any) {
      if (error instanceof Error) {
        console.error('Error deleting user: ', error);
        throw new Error(`Error deleting user: ${error.message}`);
      } else {
        throw new Error('An unknown error occurred');
      }
    }
  }
}
