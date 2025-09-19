import { Controller, Post, Get, Put, Delete, HttpException, HttpStatus, UseGuards, Body, Param } from '@nestjs/common';
import { EnrollmentService } from './enrollment.service';
import { AuthGuard } from '../middleware/auth.guard';
import { IsAdminGuard } from '../middleware/isAdmin.guard';
// import { getUserByIdDto } from '../User/userdto';
import { CreateEnrollmentDto, GetEnrollmentByIdDto, GetCourseEnrollmentsDto, GetStudentEnrollmentsDto, DeleteEnrollmentDto} from './enrollmentdto';

@Controller('enrollment')
@UseGuards(AuthGuard)
export class EnrollmentControlller {
    constructor(private readonly enrollmentService: EnrollmentService) {}

    @Post('create')
    @UseGuards(IsAdminGuard)
    async createEnrollment(@Body() enrollmentData: CreateEnrollmentDto): Promise<any> {

        try {
            const newEnrollment = await this.enrollmentService.createEnrollment(enrollmentData);
            return { success: true, message: 'Student successfully enrolled in this course', newEnrollment };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred while attempting to create an enrollment', HttpStatus.UNAUTHORIZED);
            }
        }
    }

    @Get('enrollments')
    @UseGuards(IsAdminGuard)
    async getAllEnrollments(): Promise<any> {

        try {
            const enrollments = await this.enrollmentService.getAllEnrollments();
            return { success: true, message: 'Successfully retrieved all enrollments', enrollments };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred while attempting to retreive all enrollments', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

    @Get(':id/enrollment')
    @UseGuards(IsAdminGuard)
    async getEnrollmentById(@Param('id') id: GetEnrollmentByIdDto): Promise<any> {

        try {
            const enrollmentId = String(id);
            const enrollment = await this.enrollmentService.getEnrollmentById(enrollmentId);
            return { success: true, message: 'Enrollment retrieved successfully', enrollment }
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred while attempting to retreive enrollment by id', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

    @Get(':id/course_enrollment')
    @UseGuards(IsAdminGuard)
    async getCourseEnrollments(@Param('id') id: GetCourseEnrollmentsDto): Promise<any> {

        try {
            const courseId = Number(id);
            const courseEnrollments = await this.enrollmentService.getCourseEnrollments(courseId);
            return { success: true, message: 'Successfully retrieved all enrollment data for this course', courseEnrollments };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred while attempting to retreive all course enrollment data', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

    @Get(':id/student_enrollment')
    async getStudentEnrollments(@Param('id') id: GetStudentEnrollmentsDto): Promise<any> {

        try {
            const studentId = Number(id);
            const studentEnrollments = await this.enrollmentService.getStudentEnrollments(studentId);
            return { success: true, message: 'Successfully retrieved all enrollment data for this student', studentEnrollments };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred while attempting to retreive all student enrollment data', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

    @Delete('delete/:id')
    @UseGuards(IsAdminGuard)
    async deleteEnrollment(@Param('id') id: DeleteEnrollmentDto): Promise<any> {

        try {
            const enrollmentId = String(id);
            const deleted = await this.enrollmentService.deleteEnrollment(enrollmentId);
            return { success: true, message: 'Successfully deleted course enrollment', deleted };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred while attempting to delete enrollment data', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

}