import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsNotEmpty, IsEmail, IsBoolean } from 'class-validator';

export class createUserDto {
  @ApiProperty({ description: 'Full name of the user', example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  fullname!: string;

  @ApiProperty({ description: 'Email address of the user', example: 'johndoe@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({ description: 'Password for the user account', example: 'user_password_123' })
  @IsString()
  @IsNotEmpty()
  password!: string;

  @ApiProperty({ description: 'Reference to user roles'})
  role!: any;

  @ApiProperty({ description: 'Role of the user', example: 'student' })
  @IsNumber()
  @IsNotEmpty()
  roleId!: Role;

  @ApiProperty({ description: 'User phone number', example: '09124454983' })
  @IsString()
  @IsNotEmpty()
  phone!: string;

  @ApiProperty({ description: 'User address', example: '123 Main St, Texas, USA' })
  @IsString()
  @IsNotEmpty()
  address!: string;

  @ApiProperty({ description: 'User profile image', example: 'profile.jpg' })
  @IsString()
  profileImage?: string | null;

  @ApiProperty({ description: 'User\'s active status', example: true })
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({ description: 'User account creation date', example: '2025-11-04' })
  @IsString()
  createdAt?: Date | string;

  @ApiProperty({ description: 'User\'s last login', example: '2025-11-04' })
  @IsString()
  lastLogin?: Date | string | null;
}

type Role = 1 | 2 | 3;


export class getUserByIdDto {
  @ApiProperty({ description: 'ID of the user to retrieve', example: 1 })
  @IsNumber()
  @IsNotEmpty()
  id!: number;
}

export class getUserByUsernameDto {
  @ApiProperty({ description: 'Username of the user to retrieve', example: 'johndoe' })
  @IsString()
  @IsNotEmpty()
  username!: string;
}

export class updateUserDto {
  @ApiProperty({ description: 'New fullname of the user', example: 'John Doe' })
  @IsString()
  fullname?: string;

  @ApiProperty({ description: 'New email address of the user', example: 'johndoe@example.com' })
  @IsEmail()
  email?: string;

  @ApiProperty({ description: 'New role of the user', example: 1 })
  @IsNumber()
  roleId?: Role;

  @ApiProperty({ description: 'User\'s new phone number', example: '09124454983' })
  @IsString()
  phone?: string;

  @ApiProperty({ description: 'User\'s new address', example: '103 Main St, Texas, USA' })
  @IsString()
  address?: string;

  @ApiProperty({ description: 'User\'s new profile image', example: 'profile.jpg' })
  @IsString()
  profileImage?: string | null;

  @ApiProperty({ description: 'User\'s new active status', example: true })
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({ description: 'User\'s new last login date and time', example: '2025-11-04T12:34:56Z' })
  @IsString()
  lastLogin?: Date | string | null;
}

export class updateUserPasswordDto {
  @ApiProperty({ description: 'Current password of the user', example: 'current_password_123' })
  @IsString()
  @IsNotEmpty()
  current!: string;

  @ApiProperty({ description: 'New password of the user', example: 'new_password_123' })
  @IsString()
  @IsNotEmpty()
  new!: string;
}

export class deleteUserDto {
  @ApiProperty({ description: 'ID of user to delete', example: 2 })
  @IsNumber()
  @IsNotEmpty()
  id!: number;
}
