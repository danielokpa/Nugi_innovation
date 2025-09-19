import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber } from 'class-validator';

export class CreateSubmittedAssignmentDto {
    @ApiProperty({ description: 'ID of the assignment being submitted', example: '12345' })
    @IsString()
    assignmentId!: string;
    
    @ApiProperty({ description: 'Reference to assignment' })
    assignment: any;
    
    @ApiProperty({ description: 'ID of student submitting assignment', example: 4 })
    @IsNumber()
    submittedBy!: number;        

    @ApiProperty({ description: 'Reference to student submitting assignment' })
    student: any;        
    
    @ApiProperty({ description: 'Date of assignment submission', example: '2025-11-04' })
    @IsString()
    submittedAt?: string | Date;
    
    @ApiProperty({ description: 'Answer to the assignment question' })
    @IsString()
    answer?: string;
    
    @ApiProperty({ description: 'File submitted for the assignment, if any', example: 'assignment1.pdf' })
    @IsString()
    file?: string;
    
}
type AssignmentStatus = "Graded" | "Not_Graded";

export class GetSubmittedAssignmentByIdDto {
    @ApiProperty({ description: 'ID of submitted assignment to retrieve', example: 'wr564ifjdnvd' })
    @IsString()
    id!: string;
}

export class GetStudentSubmittedAssignment {
    @ApiProperty({ description: 'ID of students to retrieve submitted assignments for', example: 3 })
    @IsNumber()
    submittedBy!: number;
}

export class GetSubmittedAssignmentsDto {
    @ApiProperty({ description: 'ID of assignment to retrieve submitted assignments for', example: 'eengjjjri4gf' })
    @IsString()
    assignmentId!: string;
}

export class GradeSubmittedAssignmentDto {
    @ApiProperty({ description: 'Grade awarded for the submitted assignment', example: 85 })
    @IsNumber()
    grade!: number;

    @ApiProperty({ description: 'ID of the user who graded the assignment', example: 1 })
    @IsNumber()
    gradedBy!: number;

    @ApiProperty({ description: 'Feedback for the submitted assignment', example: 'Nice work!!' })
    @IsString()
    feedback!: string;

    @ApiProperty({ description: 'Date when the assignment was graded', example: '2025-11-04' })
    @IsString()
    gradedAt!: string | Date;
    
    @ApiProperty({ description: 'Status of the submitted assignment', example: 'Not_Graded' })
    @IsString()
    status!: AssignmentStatus | undefined;

}

export class UpdateSubmittedAssignmentDto {
    @ApiProperty({ description: 'New Grade for submitted assignment', example: 65 })
    @IsNumber()
    grade!: number;

    @ApiProperty({ description: 'ID of the user who graded the assignment', example: 1 })
    @IsNumber()
    gradedBy!: number;

    @ApiProperty({ description: 'New feedback for submitted assignment', example: 'You can do better!' })
    @IsString()              
    feedback?: string;
    
    @ApiProperty({ description: 'New date when submitted assignment is graded', example: '2025-10-11' })
    @IsString()        
    gradedAt?: string | Date | undefined;
    
    @ApiProperty({ description: 'New graded status for submitted assignment', example: 'Graded' })
    @IsString()
    status?: AssignmentStatus | undefined;
}

export class DeleteSubmittedAssignmentDto {
    @ApiProperty({ description: 'ID of Submitted assignment to be deleted', example: 'tnbfujng646k5433' })
    @IsString()
    id!: string;
}