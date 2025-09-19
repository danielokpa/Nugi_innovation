import { Controller, Post, Get, Put, Delete, Body, Req, Param, HttpException, HttpStatus, UseGuards, UploadedFile, UseInterceptors, Request } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { AssignmentService } from './assignment.service';
import { AuthGuard } from '../middleware/auth.guard';
import { IsTeacher_AdminGuard } from '../middleware/isTeacher_Admin.guard';
import { CreateAssignmentDto, GetAssignmentByIdDto, GetCourseAssignmentsDto, GetTeacherAssignmentsDto, UpdateAssignmentDto, DeleteAssignmentDto } from './assignmentdto';


@Controller('assignment')
@UseGuards(AuthGuard, IsTeacher_AdminGuard)
export class AssignmentController {
    constructor(private readonly assignmentService: AssignmentService) {}

    @Post('create')
    @UseInterceptors(FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/assignments/', // specify the upload directory
        filename: (req, file, cb) => {
        const date = new Date();
        const formattedDate = date.toISOString().split('T')[0];
          cb(null, `${formattedDate}_${file.originalname}`);
        },
      }),
    }),)
    async createAssignment(@UploadedFile() file: Express.Multer.File, @Req() req: Request): Promise<any> {

        try {
            // console.log('Request: ', req);
            const assignmentData: CreateAssignmentDto = req.body as any;
            // console.log('Assignment data: ', assignmentData);

            // console.log('File: ', file);
            if (file) {
                assignmentData.file = file.filename;
            } else {
                throw new Error('No file uploaded');
            }
            const newAssignment = await this.assignmentService.createAssignment(assignmentData);
            return { success: true, message: 'Assignment successfully created', newAssignment };
        } catch (error: any) {
            if (error instanceof HttpException) {
                console.error(`Error creating assignment: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                console.error(`Error creating assignment: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

    }

    @Get('assignments')
    async getAllAssignments(): Promise<any> {

        try {
            const assignments = await this.assignmentService.getAllAssignments();
            return { success: true, message: 'Succesfully retrieved all assignments', assignments };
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

    @Get(':id/assignment')
    async getAssignmentById(@Param('id') id: GetAssignmentByIdDto): Promise<any> {

        try {
            const assignment = await this.assignmentService.getAssignmentById(id);
            return { success: true, message: 'Successfully retrieved assignment', assignment };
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


    @Get(':id/course_assignment')
    async getCourseAssignments(@Param('id') id: GetCourseAssignmentsDto): Promise<any> {

        try {
            const courseAssignments = await this.assignmentService.getCourseAssignments(id);
            return { success: true, message: 'All assignments for this course retrieved successfully', courseAssignments };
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


    @Get(':id/teacher_assignments')
    async getTeacherAssignments(@Param('id') id: GetTeacherAssignmentsDto): Promise<any> {

        try {
            const teacherAssignments = await this.assignmentService.getTeacherAssignment(id);
            return { success: true, message: 'All assignments for this teacher retrieved successfully', teacherAssignments };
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

    @Put(':id/update')
    async updateAssignmentDetails(@Param('id') id: GetAssignmentByIdDto, @Body() assignmentUpdates: UpdateAssignmentDto): Promise<any>  {

        try {
            const updates = await this.assignmentService.updateAssignmentDetails(id, assignmentUpdates);
            return { success: true, message: 'Successfully updated assignment details', updates };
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

    @Delete(':id/delete')
    async deleteAssignment(@Param('id') id: DeleteAssignmentDto): Promise<any> {

        try {
            const deleted = await this.assignmentService.deleteAssignment(id);
            return { success: true, message: 'Assignment deleted successfully', deleted };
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
