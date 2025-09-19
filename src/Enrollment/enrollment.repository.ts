import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';


@Injectable()
export class EnrollmentRepository {
    constructor(private readonly prismaService: PrismaService) {}

    async createEnrollment(enrollmentData: Prisma.EnrollmentCreateInput): Promise<any> {

        try {
            return this.prismaService.enrollment.create({ data: enrollmentData });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                console.error(`Error creating enrollment: ${error.message}`)
                throw new Error(`Error enrolling student in a course ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error enrolling student in a course: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to enroll student in a course');
            }
        }

    }

    async getAllEnrollments(): Promise<any> {

        try {
            return this.prismaService.enrollment.findMany();
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving all course enrollments: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving all enrollments: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all enrollments');
            }
        }

    }

    async getEnrollmentById(id: string): Promise<any> {

        try {
            return this.prismaService.enrollment.findUnique({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving enrollment by id`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving enrollment by id: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve enrollemnt by id');
            }
        }

    }

    async getEnrollmentForCourse(courseId: number): Promise<any> {

        try {
            return this.prismaService.enrollment.findMany({ where: {courseId} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving all enrollments for a course: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving all enrollments for a course: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while retrieving all enrollments for a course');
            }
        }

    }

    async getEnrollmentsForStudent(studentId: number): Promise<any> {

        try {
            return this.prismaService.enrollment.findMany({ where: {userId: studentId} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving all enrollments for a student: ${error.message}`)
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving all enrollments for a student: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all enrollments for a student');
            }
        }

    }

    async deleteEnrollment(id: string): Promise<any> {
        
        try {
            return this.prismaService.enrollment.delete({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error deleting enrollment: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error deleting enrollment: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to delete enrollment');
            }
        }

    }

}