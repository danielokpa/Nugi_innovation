import {
  Controller,
  Post,
  Body,
  Get,
  Put,
  Delete,
  Param,
  HttpStatus,
  HttpException,
  UseGuards
} from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto, getUserByIdDto, updateUserDto, updateUserPasswordDto, deleteUserDto } from './userdto';
import { AuthGuard } from '../middleware/auth.guard';
import { IsAdminGuard } from '../middleware/isAdmin.guard';

@Controller('user')
export class userController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  async createUser(@Body() userData: createUserDto) {
    try {
      const newUser = await this.userService.createUser(userData);
      return { success: true, message: 'User created successfully', newUser };
    } catch (error: any) {
      if (error instanceof HttpException) {
        throw new HttpException(error.message, HttpStatus.BAD_REQUEST)
      } else if (error instanceof Error) {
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

  @Get('users')
  @UseGuards(AuthGuard, IsAdminGuard)
  async getAllUsers() {
    try {
      const users = await this.userService.getAllUsers();
      return { success: true, message: 'All users retrieved successfully', users };
    } catch (error: any) {
      if (error instanceof HttpException) {
        console.error('Error logging in user: ', error);
        throw new HttpException(
          error.message,
          HttpStatus.BAD_REQUEST,
        );
      } else if (error instanceof Error) {
        console.error('Error retrieving all users: ', error);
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

  @Get('user/:id')
  @UseGuards(AuthGuard, IsAdminGuard)
  async getUserById(@Param('id') id: getUserByIdDto) {
    try {
      const userId = Number(id);
      const user = await this.userService.getUserById(userId);
      return { success: true, message: 'User retrieved successfully', user };
    } catch (error: any) {
      if (error instanceof HttpException) {
        console.error('Error logging in user: ', error);
        throw new HttpException(
          error.message,
          HttpStatus.BAD_REQUEST,
        );
      } else if (error instanceof Error) {
        console.error('Error retrieving user: ', error);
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

  @Get('search')
  @UseGuards(AuthGuard, IsAdminGuard)
  async getUserByUsername(@Body('username') username: string) {
    try {
      const users = await this.userService.getUserByUsername(username);
      return { success: true, message:'User(s) retrieved successfully', users };
    } catch (error: any) {
      if (error instanceof HttpException) {
        console.error('Error logging in user: ', error);
        throw new HttpException(
          error.message,
          HttpStatus.BAD_REQUEST,
        );
      } else if (error instanceof Error) {
        console.error('Error retrieving user by user name: ', error);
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

  @Put('update/:id')
  @UseGuards(AuthGuard, IsAdminGuard)
  async updateUserDetails(
    @Param('id') id: getUserByIdDto,
    @Body() userUpdate: updateUserDto,
  ) {
    try {
      const userId = Number(id);
      const update = await this.userService.updateUserDetails(
        userId,
        userUpdate,
      );
      return { success: true, message: 'User details updated successfully', update };
    } catch (error: any) {
      if (error instanceof HttpException) {
        console.error('Error logging in user: ', error);
        throw new HttpException(
          error.message,
          HttpStatus.BAD_REQUEST,
        );
      } else if (error instanceof Error) {
        console.error('Error updating user details: ', error);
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

  @Put('update_password/:id')
  @UseGuards(AuthGuard, IsAdminGuard)
  async updatePassword(
    @Param('id') id: getUserByIdDto,
    @Body() passwordData: updateUserPasswordDto,
  ) {
    try {
      const userId = Number(id);
      const update = await this.userService.updateUserPassword(
        userId,
        passwordData,
      );
      return { success: true, message: 'Password updated successfully', update };
    } catch (error: any) {
      if (error instanceof HttpException) {
        console.error('Error logging in user: ', error);
        throw new HttpException(
          error.message,
          HttpStatus.BAD_REQUEST,
        );
      } else if (error instanceof Error) {
        console.error('Error updating user password: ', error);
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

  @Delete('delete/:id')
  @UseGuards(AuthGuard, IsAdminGuard)
  async deleteUser(@Param('id') id: deleteUserDto) {
    try {
      const userId = Number(id);
      const deleted = await this.userService.deleteUser(userId);
      return { success: true, message: 'User deleted successfully', deleted };
    } catch (error: any) {
      if (error instanceof HttpException) {
        console.error('Error logging in user: ', error);
        throw new HttpException(
          error.message,
          HttpStatus.BAD_REQUEST,
        );
      } else if (error instanceof Error) {
        console.error('Error deleting user: ', error);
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
}
