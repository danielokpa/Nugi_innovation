import { Controller, Post, Get, Put, Delete, Body, Param, HttpException, HttpStatus, UseGuards } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { AuthGuard } from '../middleware/auth.guard';
import { IsTeacher_AdminGuard } from '../middleware/isTeacher_Admin.guard';
import { IsAdminGuard } from '../middleware/isAdmin.guard';
import { CreateAttendanceDto, GetAdminRecordedAttendancesDto, GetAttendanceByIdDto, GetAttendanceByStatusDto, GetCourseAttendanceDto, GetStudentAttendanceDto, GetAttendanceMarkedAtDto, updateAttendanceDto, DeleteAttendanceDto } from './attendancedto';
import { JsonWebTokenError } from 'jsonwebtoken';
import type { attendanceStatus } from './attendancedto';


@Controller('attendance')
@UseGuards(AuthGuard, IsTeacher_AdminGuard)
export class AttendanceController {
    constructor(private readonly attendanceService: AttendanceService) {}

    @Post('record')
    async recordAttendance(@Body() attendanceData: CreateAttendanceDto): Promise<any> {
        try {
            const newAttendance = await this.attendanceService.recordAttendance(attendanceData);
            return { success: true, message: 'Succesfully recorded attendance', newAttendance };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof JsonWebTokenError) {
                throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get('attendances')
    @UseGuards(IsAdminGuard)
    async getAllAttendanceRecords(): Promise<any> {
        try {
            const attendanceRecords = await this.attendanceService.getAllAttendanceRecords();
            return { success: true, message: 'Successfully retrieved all attendance records', attendanceRecords };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof JsonWebTokenError) {
                throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }
    
    @Get(':id/attendance')
    async getAttendanceById(@Param('id') id: GetAttendanceByIdDto): Promise<any> {
        try {
            const attendance = await this.attendanceService.getAttendanceById(id);
            return { success: true, message: 'Successfully retrieved attendance by id', attendance };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof JsonWebTokenError) {
                throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get(':id/course_attedance')
    async getCourseAttendance(@Param('id') id: GetCourseAttendanceDto): Promise<any> {
        try {
            const courseAttendance = await this.attendanceService.getCourseAttendance(id);
            return { success: true, message: 'Successfully retrieved all attendance records for this course', courseAttendance };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof JsonWebTokenError) {
                throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get(':id/student_attendance')
    async getStudentAttendance(@Param('id') id: GetStudentAttendanceDto): Promise<any> {
        try {
            const studentAttendance = await this.attendanceService.getStudentAttendance(id);
            return { success: true, message: 'Successfully retrieved all attendance records for this student', studentAttendance };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof JsonWebTokenError) {
                throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get(':id/attendance/admin')
    @UseGuards(IsAdminGuard)
    async getAttendanceReceordByAdmin(@Param('id') id: GetAdminRecordedAttendancesDto): Promise<any> {
        try {
            const adminAttendanceRecords = await this.attendanceService.getAttendanceRecordedByAdmin(id);
            return { success: true, message: 'Successfully retrieved all attendance records taken by this admin', adminAttendanceRecords };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof JsonWebTokenError) {
                throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get('status/attendance')
    async getAttendanceRecordsByStatus(@Body() status: attendanceStatus): Promise<any> {
        try {
            const attendances = await this.attendanceService.getAttendanceByStatus(status);
            return { success: true, message: `Successfully retrieved all attendance records with the ${status} status`, attendances };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof JsonWebTokenError) {
                throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get('date/attendance')
    async getAttendanceByDateRecorded(@Body() date: string | Date): Promise<any> {
        try {
            const attendance = await this.attendanceService.getAttendanceMarkedAt(date);
            return { success: true, message: 'Successfully retrieved all attendance records taken at this date', attendance };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof JsonWebTokenError) {
                throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Put(':id/update')
    async updateAttednanceRecord(@Param('id') id: GetAttendanceByIdDto, @Body() attendanceUpdates: updateAttendanceDto): Promise<any> {
        try {
            const attendanceUpdate = await this.attendanceService.updateAttendanceRecords(id, attendanceUpdates);
            return { success: true, message: 'Sucessfully updated attendance record', attendanceUpdate };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof JsonWebTokenError) {
                throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Delete(':id/delete')
    @UseGuards(IsAdminGuard)
    async deleteAttendanceRecord(@Param('id') id: DeleteAttendanceDto): Promise<any> {
        try {
            const deleted = await this.attendanceService.deleteAttendanceReccord(id);
            return { success: true, message: 'Successfully deleted attendance record', deleted };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof JsonWebTokenError) {
                throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

}