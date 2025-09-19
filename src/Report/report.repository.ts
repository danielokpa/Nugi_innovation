import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class ReportRepository {
    constructor(private readonly prismaService: PrismaService) {}

    async submitReport(reportData: Prisma.ReportCreateInput): Promise<any> {
        
        try {
            return this.prismaService.report.create({ data: reportData });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error submitting report: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error submitting report: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to create report');
            }
        }

    }

    async getAllReports(): Promise<any> {

        try {
            return this.prismaService.report.findMany();
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving all reports: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving all reports: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all reports');
            }
        }

    }

    async getReportById(id: string): Promise<any> {
        
        try {
            return this.prismaService.report.findUnique({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving report by id: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving report by id: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve report by id');
            }
        }

    }

    async getCourseReports(id: number): Promise<any> {

        try {
            return this.prismaService.report.findMany({ where: {submittedFor: id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving reports for this course: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving reports for this course: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve reports for this course');
            }
        }

    }

    async getUserReports(id: number): Promise<any> {

        try {
            return this.prismaService.report.findMany({ where: {submittedBy: id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving reports for this student: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving reports for this student: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve reports for this student');
            }
        }

    }

    async reviewReport(id: string, reviewData: Prisma.ReportUpdateInput): Promise<any> {

        try {
            return this.prismaService.report.update({ where: {id}, data: reviewData });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error reviewing report: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error reviewing report: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to review report');
            }
        }

    }

    async updateReport(id: string, reportUpdates: Prisma.ReportUpdateInput): Promise<any> {

        try {
            return this.prismaService.report.update({ where: {id}, data: reportUpdates });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error updating report details: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error updating report details: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to update report details');
            }
        }

    }

    async deleteReport(id: string): Promise<any> {

        try {
            return this.prismaService.report.delete({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error deleting report: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error deleting report: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to delete report');
            }
        }

    }
    
}