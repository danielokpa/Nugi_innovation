import { Post, Body, Get, UseGuards, Controller, Req, Res, HttpStatus, HttpException } from '@nestjs/common';
import { RevokedTokenService } from './revoked.service';
import { AuthGuard } from '../middleware/auth.guard';
// import { createRevokedTokenDto, getRevokedToken } from './revokeddto';
import type { Request, Response } from 'express';

@Controller('exit')
@UseGuards(AuthGuard)
export class RevokedController {
    constructor(private readonly revokedService: RevokedTokenService) {}


    @Get('revoked')
    async getRevokedToken(@Body('token') token: string) {
        try {
            const revoked = await this.revokedService.findRevoked(token);
            return revoked;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }
}