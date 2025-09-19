import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNumber } from 'class-validator';

export type attendanceStatus = 'Present' | 'Absent';

export class CreateAttendanceDto {
    @ApiProperty({ description: 'ID of user you scores the assignment', example: 2 })
    @IsNumber()
    markedBy!: number;
    
    @ApiProperty({ description: 'ID of student whose attendance is taken', example: 3 })
    @IsNumber()
    markedFor!: number;
    
    @ApiProperty({ description: 'ID of the course for which attendance is taken', example: 1 })
    @IsNumber()
    attended!: number;
    
    @ApiProperty({ description: 'Reference to the user who marked the attendance' })
    marker: any;
    
    @ApiProperty({ description: 'Reference to the student whose attendance is being marked' })
    student: any;
    
    @ApiProperty({ description: 'Reference to the course which attendance is being marked for' })
    course: any;
    
    @ApiProperty({ description: 'Date when attendance was marked', example: '2025-10-14' })
    @IsString()
    markedAt?: Date | string | undefined;
    
    @ApiProperty({ description: "Student's attendance status", example: 'Present' })
    @IsString()
    status?: attendanceStatus | undefined
}

export class GetAttendanceByIdDto {
    @ApiProperty({ description: 'ID of the attendance record to retrieve', example: 'bjdkki53ngjfmv' })
    @IsString()
    id!: string;
}

export class GetCourseAttendanceDto {
    @ApiProperty({ description: 'ID of course which attendance was taken for', example: 1 })
    @IsNumber()
    attended!: number;
}

export class GetStudentAttendanceDto {
    @ApiProperty({ description: 'ID of student whose attendance is being retrieved', example: 3 })
    @IsNumber()
    markedFor!: number;
}

export class GetAdminRecordedAttendancesDto {
    @ApiProperty({ description: 'ID of the admin who recorded the attendance', example: 1 })
    @IsNumber()
    markedBy!: number;
}

export class GetAttendanceByStatusDto {
    @ApiProperty({ description: 'Attendance status to filter by', example: 'Present' })
    @IsString()
    status!: attendanceStatus;
}

export class GetAttendanceMarkedAtDto {
    @ApiProperty({ description: 'Date when attendance was taken', example: '2025-10-14' })
    @IsString()
    date!: Date | string;
}

export class updateAttendanceDto {
    @ApiProperty({ description: 'ID of student whose attendance is being updated', example: 3 })
    @IsNumber()
    markedFor?: number;

    @ApiProperty({ description: 'ID of course which attendance is being updated for', example: 1 })
    @IsNumber()
    attended?: number;

    @ApiProperty({ description: 'Reference to admin who recorded the attendance', example: { id: 1, name: "Admin User" } })
    marker: any;

    @ApiProperty({ description: 'Reference to student whose attendance is being updated', example: { id: 3, name: "Student User" } })
    student: any;

    @ApiProperty({ description: 'Reference to course which attendance is being updated for', example: { id: 1, name: "Course Name" } })
    course: any;
    
    @ApiProperty({ description: 'New date when attendance was marked', example: '2025-10-14' })
    @IsString()
    markedAt?: Date | string | undefined;

    @ApiProperty({ description: "Student's attendance status", example: 'Present' })
    @IsString()
    status?: attendanceStatus | undefined
}

export class DeleteAttendanceDto { 
    @ApiProperty({ description: 'ID of the attendance record to delete', example: 'bjdkki53ngjfmv' })
    @IsString()
    id!: string;
}