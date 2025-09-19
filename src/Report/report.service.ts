import { Injectable } from '@nestjs/common';
import { ReportRepository } from './report.repository';
import { CreateReportDto, GetReportByIdDto, GetCourseReportsDto, GetUserReportsDto, ReviewReportDto, UpdateReportDto, DeleteReportDto } from './reportdto';


@Injectable()
export class ReportService {
    constructor(private readonly reportRepository: ReportRepository) {}

    async submitReport(reportData: CreateReportDto): Promise<any> {

        try {
            if (!reportData) {
                throw new Error('All fields are required')
            }

            const newReport = await this.reportRepository.submitReport(reportData);
            if (!newReport) {
                return 'Report not created';
            }
            return newReport;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error submitting report: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to create report');
            }
        }

    }

    async getAllReports(): Promise<any> {

        try {
            const reports = await this.reportRepository.getAllReports();
            if (!reports || reports.length === 0) {
                return 'No report found';
            }
            return reports;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving all reports: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all reports');
            }
        }

    }

    async getReportById(id: GetReportByIdDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not provided');
            }
            const reportId = String(id);
            const report = await this.reportRepository.getReportById(reportId);
            if (!report) {
                return 'Report not found';
            }
            return report;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving report by id: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve report by id');
            }
        }

    }

    async getCourseReports(id: GetCourseReportsDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not provided');
            }
            const courseId = Number(id);
            const courseReports = await this.reportRepository.getCourseReports(courseId);
            if (!courseReports || courseReports.length === 0) {
                return 'No reports found for this course';
            }
            return courseReports;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving course reports: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve course reports');
            }
        }

    }

    async getUserReports(id: GetUserReportsDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not provided');
            }
            const userId = Number(id);
            const userReports = await this.reportRepository.getUserReports(userId);
            if (!userReports || userReports.length === 0) {
                return 'No reports found for this user';
            }
            return userReports;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving user reports: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve user reports');
            }
        }

    }

    async reviewReport(id: GetReportByIdDto, reviewData: ReviewReportDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not provided');
            }
            if (!reviewData) {
                throw new Error('All fields are required');
            }
            const reportId = String(id);
            const status = 'Reviewed';
            const reviewedAt = new Date().toISOString();
            reviewData.status = status;
            reviewData.reviewedAt = reviewedAt;
            const reviewed = await this.reportRepository.reviewReport(reportId, reviewData);
            if (!reviewed) {
                return 'Unable to review report';
            }
            return reviewed;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error reviewing report: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to review report');
            }
        }

    }

    async updateReport(id: GetReportByIdDto, reportUpdates: UpdateReportDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not provided');
            }
            if (!reportUpdates) {
                throw new Error('All fields are required');
            }
            const reportId = String(id);
            const reviewedAt = new Date().toISOString();
            reportUpdates.reviewedAt = reviewedAt;
            const updates = await this.reportRepository.updateReport(reportId, reportUpdates);
            if (!updates) {
                return 'Unable to update report';
            }
            return updates;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error updating report: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to update report');
            }
        }

    }

    async deleteReport(id: DeleteReportDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not provided');
            }
            const reportId = String(id);
            const deleted = await this.reportRepository.deleteReport(reportId);
            if (!deleted) {
                return 'Report not deleted';
            }
            return deleted;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error deleting report: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to delete report');
            }
        }

    }
    
}