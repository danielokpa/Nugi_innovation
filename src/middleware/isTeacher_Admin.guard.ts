import { Injectable, CanActivate, ExecutionContext, HttpException, HttpStatus } from '@nestjs/common';
// import { AuthService } from './auth.service';
import { UserRequest } from '../User/user-request.interface';

@Injectable()
export class IsTeacher_AdminGuard implements CanActivate {

    async canActivate(context: ExecutionContext): Promise<boolean> {

        try {
            const request: UserRequest = context.switchToHttp().getRequest();
            return request.user.role === 1 || request.user.role === 2;
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
            } else {
                console.error('Error in isAdminGuard.CanActivate: ', error);
                throw new Error('An unknown error occurred');
            }
        }
    }
}