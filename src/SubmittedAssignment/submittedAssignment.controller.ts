import { Controller, Post, Get, Put, Delete, Body, Req, Param, HttpException, HttpStatus, UseGuards, UploadedFile, UseInterceptors, Request } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { SubmittedAssignmentService } from './submittedAssignment.service';
import { AuthGuard } from '../middleware/auth.guard';
import { IsTeacher_AdminGuard } from '../middleware/isTeacher_Admin.guard';
import { CreateSubmittedAssignmentDto, GetSubmittedAssignmentByIdDto, GetStudentSubmittedAssignment, GetSubmittedAssignmentsDto, GradeSubmittedAssignmentDto, UpdateSubmittedAssignmentDto, DeleteSubmittedAssignmentDto } from './submittedAssignmentdto';


@Controller('submit_assignment')
@UseGuards(AuthGuard)
export class SubmittedAssignmentController {
    constructor(private readonly submittedService: SubmittedAssignmentService) {}

    @Post('submit')
    @UseInterceptors(FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/answers', // specify the upload directory
        filename: (req, file, cb) => {
        const date = new Date();
        const formattedDate = date.toISOString().split('T')[0];
          cb(null, `${formattedDate}_${file.originalname}`);
        },
      }),
    }),)
    async submitAssignment(@UploadedFile() file: Express.Multer.File, @Req() req: Request): Promise<any> {
        try {
            const assignmentAnswer: CreateSubmittedAssignmentDto = req.body as any;

            if (file) {
                assignmentAnswer.file = file.filename;
            }

            const submittedAssignment = await this.submittedService.submitAssignment(assignmentAnswer);
            return { success: true, message: 'Assignment submitted successfully', submittedAssignment };
        } catch (error: any) {
            if (error instanceof HttpException) {
                console.error(`Error submitting assignment: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                console.error(`Error submitting assignment: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get('submitted_assignments')
    @UseGuards(IsTeacher_AdminGuard)
    async getAllSubmittedAssignment(): Promise<any> {
        try {
            const answers = await this.submittedService.getAllSubmittedAssignments();
            return { success: true, message: 'Successfully retrieved all submitted assignments', answers};
        } catch (error: any) {
            if (error instanceof HttpException) {
                console.error(`Error retrieving all submitted assignment: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                console.error(`Error retrieving all submitted assignment: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get(':id/submitted_assignment')
    async getSubmittedAssignmentById(@Param('id') id: GetSubmittedAssignmentByIdDto): Promise<any> {
        try {
            const submittedAssignmemt = await this.submittedService.getSubmittedAssignmentById(id);
            return { success: true, message: 'Successfully retrieved submitted assignment by id', submittedAssignmemt };
        } catch (error: any) {
            if (error instanceof HttpException) {
                console.error(`Error retrieving submitted assignment by id: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                console.error(`Error retrieving submitted assignment by id: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get(':id/student_submitted')
    async getStudentAssignment(@Param('id') id: GetStudentSubmittedAssignment): Promise<any> {
        try {
            const studentAssignments = await this.submittedService.getStudentSubmittedAssignment(id);
            return { success: true, message: "Successfully retrieved student's subimtted assignment", studentAssignments };
        } catch (error: any) {
            if (error instanceof HttpException) {
                console.error(`Error retrieving submitted assignments for this student: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                console.error(`Error retrieving submitted assignments for this student: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get(':id/assignment/answers')
    @UseGuards(IsTeacher_AdminGuard)
    async getSubmittedAssignments(@Param('id') id: GetSubmittedAssignmentsDto): Promise<any> {
        try {
            const assignmentAnswers = await this.submittedService.getSubmittedAssignments(id);
            return { success: true, message: "Successfully retrieved all answers for this assignment", assignmentAnswers };
        } catch (error: any) {
            if (error instanceof HttpException) {
                console.error(`Error retrieving submitted assignments for this assignment: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                console.error(`Error retrieving submitted assignments for this assignment: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Put(':id/assignment/grade')
    @UseGuards(IsTeacher_AdminGuard)
    async gradeSubmittedAssignment(@Param('id') id: GetSubmittedAssignmentByIdDto, @Body() gradeData: GradeSubmittedAssignmentDto): Promise<any> {
        try {
            console.log(gradeData);
            const graded = await this.submittedService.gradeSubmittedAssignment(id, gradeData);
            return { success: true, message: 'Successfully graded submitted assignment', graded };
        } catch (error: any) {
            if (error instanceof HttpException) {
                console.error(`Error retrieving submitted assignments for this student: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                console.error(`Error retrieving submitted assignments for this student: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Put(':id/update')
    @UseGuards(IsTeacher_AdminGuard)
    async updateSubmittedAssignment(@Param('id') id: GetSubmittedAssignmentByIdDto, @Body() assignmentUpdates: UpdateSubmittedAssignmentDto): Promise<any> {
        try {
            const updates = await this.submittedService.updateSubmittedAssignment(id, assignmentUpdates);
            return { success: true, message: "Successfully updated submitted assignment's details", updates };
        } catch (error: any) {
            if (error instanceof HttpException) {
                console.error(`Error updating submitted assignment details: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                console.error(`Error updating submitted assignment details: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Delete(':id/delete')
    async deleteSubmittedAssignment(@Param('id') id: DeleteSubmittedAssignmentDto): Promise<any> {
        try {
            const deleted = await this.submittedService.deleteSubmittedAssignment(id);
            return { success: true, message: 'Successfully deleted assignment', deleted };
        } catch (error: any) {
            if (error instanceof HttpException) {
                console.error(`Error deleting submitted assignment: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else if (error instanceof Error) {
                console.error(`Error deleting submitted assignment: ${error.message}`);
                throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
            } else {
                throw new HttpException('An unknown error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

}