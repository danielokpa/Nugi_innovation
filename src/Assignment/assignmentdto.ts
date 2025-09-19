import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber } from 'class-validator';

export class CreateAssignmentDto {
    @ApiProperty({ description: 'Title of the assignment', example: 'Python Assignment' })
    @IsString()
    title!: string;

    @ApiProperty({ description: 'Description of the assignment', example: 'This assignment covers basic Python topics.' })
    @IsString()
    description!: string;

    @ApiProperty({ description: 'File associated with the assignment, if any', example: 'python_assignment.pdf' })
    @IsString()

    file!: string;
 
    @ApiProperty({ description: 'Due date for the assignment', example: '2025-10-13' })
    @IsString()
    dueDate!: string | Date;

    @ApiProperty()
    teacher: any;

    @ApiProperty()
    course: any;

    @ApiProperty({ description: 'ID of the user who created the assignment', example: 1 })
    @IsNumber()
    createdBy!: number;

    @ApiProperty({ description: 'ID of the course the assignment was created for', example: 1 })
    @IsNumber()
    courseId!: number;

}

export class GetAssignmentByIdDto {
    @ApiProperty({ description: 'ID of the assignment to retrieve', example: '1' })
    @IsString()
    id!: string;
}

export class GetCourseAssignmentsDto {
    @ApiProperty({ description: 'ID of the course to retrieve assignments for', example: 1 })
    @IsNumber()
    courseId!: number;
}

export class GetTeacherAssignmentsDto {
    @ApiProperty({ description: 'ID of the teacher to retrieve assignments for', example: 1 })
    @IsNumber()
    createdBy!: number;
}

export class UpdateAssignmentDto {
    @ApiProperty({ description: 'New title for the assignment', example: 'HTML assignment' })
    @IsString()
    title?: string;

    @ApiProperty({ description: 'New description for the assignment', example: 'This assignment covers basic HTML topics.' })
    @IsString()
    description?: string;

    @ApiProperty({ description: 'New file for the assignment', example: 'html_assignment.pdf' })
    @IsString()
    file?: string;

    @ApiProperty({ description: 'New due date for the assignment', example: '2025-12-01' })
    @IsString()
    dueDate?: string | Date;

    @ApiProperty()
    teacher?: any;

    @ApiProperty()
    course?: any;

    @ApiProperty({ description: 'New ID of the user who created the assignment', example: 2 })
    @IsNumber()
    createdBy?: number;

    @ApiProperty({ description: 'New ID of course', example: 2 })
    @IsNumber()
    courseId?: number;
}

export class DeleteAssignmentDto {
    @ApiProperty({ description: 'Id of course to be deleted', example: 'bcjdkrjh665k' })
    @IsString()
    id!: string;
}