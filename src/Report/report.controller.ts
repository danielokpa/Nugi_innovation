import { Controller, Post, Get, Put, Delete, Body, Param, HttpException, HttpStatus, UseGuards } from "@nestjs/common";
import { ReportService } from './report.service';
import { AuthGuard } from '../middleware/auth.guard';
import { IsAdminGuard } from '../middleware/isAdmin.guard';
import { CreateReportDto, GetReportByIdDto, GetUserReportsDto, GetCourseReportsDto, ReviewReportDto, UpdateReportDto, DeleteReportDto } from "./reportdto";

@Controller('report')
@UseGuards(AuthGuard)
export class ReportController {
    constructor(private readonly reportService: ReportService) {}

    @Post('submit')
    async submitReport(@Body() reportData: CreateReportDto): Promise<any> {
        try {
            const newReport = await this.reportService.submitReport(reportData);
            return { success: true, message: 'Successfully submitted report', newReport };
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

    @Get('reports')
    @UseGuards(IsAdminGuard)
    async getAllReports(): Promise<any> {
        try {
            const reports = await this.reportService.getAllReports();
            return { success: true, message: 'Successfully retrieved all reports', reports };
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

    @Get(':id/report')
    @UseGuards(IsAdminGuard)
    async getReportById(@Param('id') id: GetReportByIdDto): Promise<any> {
        try {
            const report = await this.reportService.getReportById(id);
            return { success: true, message: 'Successfully retrieved report', report };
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

    @Get(':id/course_reports')
    @UseGuards(IsAdminGuard)
    async getCourseReports(@Param('id') id: GetCourseReportsDto): Promise<any> {
        try {
            const courseReports = await this.reportService.getCourseReports(id);
            return { success: true, message: 'Successfully retrieved all reports for this course', courseReports };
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

    @Get(':id/user_reports')
    async getUserReports(@Param('id') id: GetUserReportsDto): Promise<any> {
        try {
            const userReports = await this.reportService.getUserReports(id);
            return { success: true, message: 'Successfully retrieved reports for this user', userReports };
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

    @Put(':id/review')
    @UseGuards(IsAdminGuard)
    async reviewReport(@Param('id') id: GetReportByIdDto, @Body() reviewData: ReviewReportDto): Promise<any> {
        try {
            const review = await this.reportService.reviewReport(id, reviewData);
            return { success: true, message: 'Successfully reviewed report', review };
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
    @UseGuards(IsAdminGuard)
    async updateReport(@Param('id') id: GetReportByIdDto, @Body() reportUpdates: UpdateReportDto): Promise<any> {
        try {
            const updates = await this.reportService.updateReport(id, reportUpdates);
            return { success: true, message: 'Report details successfully updated ', updates };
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
    @UseGuards(IsAdminGuard)
    async deleteReport(@Param('id') id: DeleteReportDto): Promise<any> {
        try {
            const deleted = await this.reportService.deleteReport(id);
            return { success: true, message: 'Report deleted successfully', deleted };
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