import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber } from 'class-validator';

export class CreateEnrollmentDto {
    @ApiProperty({ description: 'Date when the student enrolled', example: '2023-01-01' })
    @IsString()
    enrolledAt?: Date | string;

    @ApiProperty({ description: 'ID of the course being enrolled in', example: 1 })
    @IsNumber()
    courseId!: number;

    @ApiProperty({ description: 'ID of user enrolling for the course', example: 2 })
    @IsNumber()
    userId!: number;

    @ApiProperty({ description: 'Reference to course' })
    course: any;
    
    @ApiProperty({ description: 'Reference to student' })
    student: any;

}

export class GetEnrollmentByIdDto {
    @ApiProperty({ description: 'ID of the enrollment to retrieve', example: 'rfjj4456n4njj' })
    @IsString()
    id!: string;
}

export class GetCourseEnrollmentsDto {
    @ApiProperty({ description: 'ID of the course to retrieve enrollments for', example: 1 })
    @IsNumber()
    courseId!: number;
}

export class GetStudentEnrollmentsDto {
    @ApiProperty({ description: 'ID of student to retrieve course enrollment', example: 1 })
    @IsNumber()
    studentId!: number;
}

export class DeleteEnrollmentDto {
    @ApiProperty({ description: 'ID of enrollment to delete' })
    @IsString()
    id!: string;
}