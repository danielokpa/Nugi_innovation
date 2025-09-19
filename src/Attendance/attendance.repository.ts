import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { attendanceStatus } from './attendancedto';

@Injectable()
export class AttendanceRepository {
    constructor(private readonly prismaService: PrismaService) {}

    async recordAttendance(attendanceData: Prisma.AttendanceCreateInput): Promise<any> {
        try {
            return this.prismaService.attendance.create({ data: attendanceData }); 
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error recording attendance: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error recording attendance: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to record attendance');
            }
        }
    }

    async getAllAttendance(): Promise<any> {
        try {
            return this.prismaService.attendance.findMany();
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving all attendance records: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving all attendance records: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all attendance records');
            }
        }
    }

    async getAttendanceById(id: string): Promise<any> {
        try {
            return this.prismaService.attendance.findUnique({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving all attendance records: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving all attendance records: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all attendance records');
            }
        }
    }

    async getCourseAttendance(id: number): Promise<any> {
        try {
            return this.prismaService.attendance.findMany({ where: {attended: id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving attendance records for this course: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving attendance records for this course: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve attendance records for this course');
            }
        }
    }

    async getStudentAttendance(id: number): Promise<any> {
        try {
            return this.prismaService.attendance.findMany({ where: {markedFor: id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving attendance records for this student: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving attendance records for this student: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve attendance records for this student');
            }
        }
    }

    async getAttendanceRecordedByAdmin(id: number): Promise<any> {
        try {
            return this.prismaService.attendance.findMany({ where: {markedBy: id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving attendance records recorded by this user: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving attendance records recorded by this user: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve attendance records recorded by this user');
            }
        }
    }

    async getAttendanceRecordsByStatus(status: attendanceStatus): Promise<any> {
        try {
            return this.prismaService.attendance.findMany({ where: {status} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving attendance records with this status: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving attendance records with this status: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve attendance records with this status');
            }
        }
    }

    async getAttendanceMarkedAt(date: Date | string): Promise<any> {
        try {
            const startDate = new Date(date)
            startDate.setHours(0, 0, 0, 0);
            const endDate =  new Date(date)
            endDate.setHours(23, 59, 59, 999);
            return this.prismaService.attendance.findMany({ where: { markedAt: {
                gte: startDate,
                lt: endDate
                },},
            });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving attendance records marked on this date: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving attendance records markde on this date: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve attendance records marked on this date');
            }
        }
    }

    async updateAttendanceRecord(id: string, attendanceUpdates: Prisma.AttendanceUpdateInput): Promise<any> {
        try {
            return this.prismaService.attendance.update({ where: {id}, data: attendanceUpdates });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error updating attendance record details: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error updating attendance record details: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to updating attendance record details');
            }
        }
    }

    async deleteAttendanceRecords(id: string): Promise<any> {
        try {
            return this.prismaService.attendance.delete({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error deleting attendance record: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error deleting attendance record: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to deleting attendance record');
            }
        }
    }

}
