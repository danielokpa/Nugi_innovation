import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber } from 'class-validator';

export class CreateReportDto {
    @ApiProperty({ description: 'ID of the user submitting the report', example: 2 })
    @IsNumber()
    submittedBy!: number;

    @ApiProperty({ description: 'Reference to the user submitting the report' })
    user: any;

    @ApiProperty({ description: 'ID of the course which the report is being submitted for', example: 3 })
    @IsNumber()
    submittedFor!: number;

    @ApiProperty({ description: 'Reference to the course which the report is being submitted for' })
    course: any;

    @ApiProperty({ description: 'Description of the work done', example: 'Completed the task for today.....' })
    @IsString()
    workDone!: string;

    @ApiProperty({ description: 'Description of the ongoing work', example: 'Working on the next task.....' })
    @IsString()
    ongoingWork!: string;

    @ApiProperty({ description: 'Description of the problems faced', example: 'Encountered an issue with the API.....' })
    @IsString()
    problemsFaced!: string;

    @ApiProperty({ description: 'Date when the report was submitted', example: '2023-01-01' })
    @IsString()
    submittedAt?: string | Date | undefined;

    @ApiProperty({ description: 'Status of the report', example: 'Submitted' })
    @IsString()
    status?: ReportStatus | undefined;
}

type ReportStatus = 'Submitted' | 'Reviewed';

export class GetReportByIdDto {
    @ApiProperty({ description: 'ID of the report to retrieve', example: 'rfjj4456n4njj' })
    @IsString()
    id!: string;
}

export class GetCourseReportsDto {
    @ApiProperty({ description: 'ID of the course to retrieve reports for', example: 3 })
    @IsNumber()
    id!: number;
}

export class GetUserReportsDto {
    @ApiProperty({ description: 'ID of the user to retrieve reports for', example: 2 })
    @IsNumber()
    id!: number;
}

export class ReviewReportDto {
    @ApiProperty({ description: 'Feedback for the report', example: 'Great job on the report!' })
    @IsString()
    feedback!: string;

    @ApiProperty({ description: 'Status of the report', example: 'Reviewed' })
    @IsString()
    status!: ReportStatus | undefined;

    @ApiProperty({ description: 'ID of the user reviewing the report', example: 1 })
    @IsNumber()
    reviewedBy!: number;

    @ApiProperty({ description: 'Date when the report was reviewed', example: '2023-01-02' })
    @IsString()
    reviewedAt!: Date | string | undefined;
}

export class UpdateReportDto {
    @ApiProperty({ description: 'New feedback for reporrt', example: 'Good work' })
    @IsString()
    feedback?: string;

    @ApiProperty({ description: 'New status for report', example: 'Not reviewed' })
    @IsString()
    status?: ReportStatus | undefined;

    @ApiProperty({ description: 'New ID of the user reviewing the report', example: 2 })
    @IsNumber()
    reviewedBy?: number;

    @ApiProperty({ description: 'New Date of review', example: '2023-01-02' })
    @IsString()
    reviewedAt?: Date | string | undefined;
}

export class DeleteReportDto {
    @ApiProperty({ description: 'ID of the report to delete', example: 'rfjj4456n4njj' })
    @IsString()
    id!: string;
}