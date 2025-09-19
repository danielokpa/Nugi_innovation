import { Controller, Post, Get, Put, Delete, Body, Param, HttpException, HttpStatus, UseGuards } from '@nestjs/common';
import { CourseService } from './course.service';
import { AuthGuard } from '../middleware/auth.guard';
import { IsAdminGuard } from '../middleware/isAdmin.guard';
import { CreateCourseDto, GetCourseByIdDto, UpdateCourseDto, DeleteCourseDto } from './coursedto';
import { getUserByIdDto } from 'src/User/userdto';


@Controller('course')
@UseGuards(AuthGuard)
export class CourseController {
    constructor(private readonly courseService: CourseService) {}

    @Post('create')
    @UseGuards(IsAdminGuard)
    async createCourse(@Body() courseData: CreateCourseDto): Promise<any> {

        try {
            const newCourse = await this.courseService.createCourse(courseData);
            return { success: true, message: 'Course created successfully', newCourse };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

    @Get('courses')
    async getAllCourses(): Promise<any> {

        try {
            const courses = await this.courseService.getAllCourses();
            return { success: true, message: 'Successfully retrieved all courses', courses };
        } catch(error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

    @Get(':id/course')
    async getCourseById(@Param('id') id: GetCourseByIdDto): Promise<any> {

        try {
            const courseId = Number(id);
            const course = await this.courseService.getCourseById(courseId);
            return { success: true, message: 'Course retrieved successfully', course };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

    @Get('course_name')
    async getCourseByName(@Body('course_name') name: string): Promise<any> {

        try {
            const course = await this.courseService.getCourseByName(name);
            return { success: true, message: 'Course retrieved successfully', course };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.UNAUTHORIZED);
            }
        }

    }

    @Put('update/:id')
    @UseGuards(IsAdminGuard)
    async updateCourse(@Param('id') id: getUserByIdDto, @Body() courseUpdates: UpdateCourseDto): Promise<any> {

        try {
            const courseId = Number(id);
            const updates = await this.courseService.updateCourseDetails(courseId, courseUpdates);
            return { success: true, message: 'Course details successfully updated', updates };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

    @Delete('delete/:id')
    @UseGuards(IsAdminGuard)
    async deleteCourse(@Param('id') id: DeleteCourseDto): Promise<any> {

        try {
            const courseId = Number(id);
            const deleted = await this.courseService.deleteCourse(courseId);
            return { success: true, message: 'Course deleted successfully', deleted };
        } catch (error: any) {
            if (error instanceof HttpException) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

}