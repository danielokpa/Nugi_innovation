import { Injectable } from "@nestjs/common";
import { AttendanceRepository } from "./attendance.repository";
import { CreateAttendanceDto, GetAttendanceByIdDto, GetCourseAttendanceDto, GetStudentAttendanceDto, GetAdminRecordedAttendancesDto, GetAttendanceByStatusDto, GetAttendanceMarkedAtDto, updateAttendanceDto, DeleteAttendanceDto } from "./attendancedto";
import type { attendanceStatus } from "./attendancedto";

@Injectable()
export class AttendanceService {
    constructor(private readonly attendanceRepository: AttendanceRepository) {}

    async recordAttendance(attendanceData: CreateAttendanceDto): Promise<any> {
        
        try {
            if (!attendanceData) {
                throw new Error('All fields are required');
            }

            const newAttendance = await this.attendanceRepository.recordAttendance(attendanceData);
            if (!newAttendance) {
                return 'Attendance not recorded';
            }
            return newAttendance
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error recording attendance: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred');
            }
        }

    }


    async getAllAttendanceRecords(): Promise<any> {

        try {

            const attendanceRecords = await this.attendanceRepository.getAllAttendance();
            if (!attendanceRecords || attendanceRecords.length === 0) {
                return 'No attendance record found';
            }
            return attendanceRecords;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving all attendance records: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred');
            }
        }

    }

    async getAttendanceById(id: GetAttendanceByIdDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not found');
            }
            const attendanceId = String(id);
            const attendance = await this.attendanceRepository.getAttendanceById(attendanceId);
            if (!attendance) {
                return 'Attendance not found';
            }
            return attendance;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieivng attendance record by id: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred');
            }
        }

    }


    async getCourseAttendance(id: GetCourseAttendanceDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not found');
            }
            const courseId = Number(id);
            const courseAttendanceRecords = await this.attendanceRepository.getCourseAttendance(courseId);
            if (!courseAttendanceRecords || courseAttendanceRecords.length === 0) {
                return 'No attendance record found for this course';
            }
            return courseAttendanceRecords;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving attendance records for this course: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred');
            }
        }

    }


    async getStudentAttendance(id: GetStudentAttendanceDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not found');
            }
            const studentId = Number(id);
            const studentAttendances = await this.attendanceRepository.getStudentAttendance(studentId);
            if (!studentAttendances || studentAttendances.length === 0) {
                return 'No attendance marked for this student';
            }
            return studentAttendances;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving attendance records for this student: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred');
            }
        }

    }

    async getAttendanceRecordedByAdmin(id: GetAdminRecordedAttendancesDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not found');
            }
            const adminId = Number(id);
            const adminAttendances = await this.attendanceRepository.getAttendanceRecordedByAdmin(adminId);
            if (!adminAttendances || adminAttendances.length === 0) {
                return 'No attendances were taken by this admin';
            }
            return adminAttendances;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving attendance records marked by this admin: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred');
            }
        }

    }


    async getAttendanceByStatus(status: attendanceStatus): Promise<any> {

        try {
            if (!status) {
                throw new Error('Status not found');
            }
            // const attendanceStatus: attendanceStatus = String(status);
            const attendances = await this.attendanceRepository.getAttendanceRecordsByStatus(status); 
            if (!attendances || attendances.length === 0) {
                return `No attendace found with the ${status} status`;
            }
            return attendances;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving attendance records with this status: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred');
            }
        }

    }


    async getAttendanceMarkedAt(date: Date | string): Promise<any> {

        try {
            if (!date) {
                throw new Error('Date not found');
            }
            const attendances = await this.attendanceRepository.getAttendanceMarkedAt(date);
            if (!attendances || attendances.length === 0) {
                return 'No attendance records taken at this date';
            } 
            return attendances;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving attendance records taken at this date: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred');
            }
        }

    }


    async updateAttendanceRecords(id: GetAttendanceByIdDto, attendanceUpdates: updateAttendanceDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not found');
            }
            if (!attendanceUpdates) {
                throw new Error('At least one field is required');
            }
            const attendanceId = String(id);
            const update = await this.attendanceRepository.updateAttendanceRecord(attendanceId, attendanceUpdates);
            if (!update) {
                return 'Update not completed';
            }
            return update;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error updating attendance record: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred');
            }
        }

    }


    async deleteAttendanceReccord(id: DeleteAttendanceDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('Id not found');
            }
            const attendanceId = String(id);
            const deleted = await this.attendanceRepository.deleteAttendanceRecords(attendanceId);
            if (!deleted) {
                return 'Attedance record not deleted';
            }
            return deleted;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error deleting attendance record: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred');
            }
        }

    }

}