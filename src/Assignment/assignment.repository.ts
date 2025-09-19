import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class AssignmentRepository {
    constructor(private readonly prismaService: PrismaService) {}

    async createAssignment(assignmentData: Prisma.AssignmentCreateInput): Promise<any> {

        try {
            return this.prismaService.assignment.create({ data: assignmentData });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Erro creating assignment: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error creating assignment: ${error.message}`);
            } else {
                throw new Error('An unknown error while attempting to create an assignment');
            }
        }

    }

    async getAllAssignments(): Promise<any> {

        try {
            return this.prismaService.assignment.findMany();
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving all assignments: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving all users: ${error.message}`);
            } else {
                throw new Error('An unknown error while attempting to retrieve all assignments');
            }
        }

    }

    async getAssignmentById(id: string): Promise<any> {

        try {
            return this.prismaService.assignment.findUnique({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving assignment by id: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving assignment by id: ${error.message}`);
            } else {
                throw new Error('An unknown error while attempting to retrieve assignment by id')
            }
        }

    }

    async getCourseAssignments(courseId: number): Promise<any> {

        try {
            return this.prismaService.assignment.findMany({ where: {courseId} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving assignments for this course: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving assignments for this course: ${error.message}`);
            } else {
                throw new Error('An unknown error while attempting to retrieve assignments for this course');
            }
        }

    }

    async getTeacherAssignments(teacherId: number): Promise<any> {

        try {
            return this.prismaService.assignment.findMany({ where: {createdBy: teacherId} });
        } catch (error: any) {
            if (Error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving teacher's assignments: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving teacher's assignments: ${error.message}`);
            } else {
                throw new Error('An unknown error while attempting to retrieve assignments created by this teacher');
            }
        }

    }

    async updateAssignmentDetails(id: string, assignmentUpdates: Prisma.AssignmentUpdateInput): Promise<any> {

        try {
            return this.prismaService.assignment.update({ where: {id}, data: assignmentUpdates });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error updating assignment data: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error updating assignment data: ${error.message}`);
            } else {
                throw new Error('An unknown error while attempting to update assignment details');
            }
        }

    }

    async deleteAssignment(id: string): Promise<any> {

        try {
            return this.prismaService.assignment.delete({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error deleting assignment: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error deleting assignment: ${error.message}`);
            } else {
                throw new Error('An unknown error while attempting to deletee assignment details');
            }
        }

    }
    
}