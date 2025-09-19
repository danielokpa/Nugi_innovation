import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class createRevokedTokenDto {
  @ApiProperty({ description: 'Token to revoke', example: 'ejbyw48865ngbfhjndjrfnhdjgnf' })
  @IsString()
  token!: string;
}

export class getRevokedToken {
  @ApiProperty({ description: 'Token to retrieve', example: 'ejbyw48865ngbfhjndjrfnhdjgnf' })
  @IsString()
  token!: string;
}