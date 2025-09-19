import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';


@Injectable()
export class SubmittedAssignmentRepository {
    constructor(private readonly prismaService: PrismaService) {}

    async submitAssignment(assignmentAnswer: Prisma.SubmittedAssignmentCreateInput): Promise<any> {
        try {
            return this.prismaService.submittedAssignment.create({ data: assignmentAnswer });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to submit assignment');
            }
        }
    }

    async getAllSubmittedAssignments(): Promise<any> {
        try {
            return this.prismaService.submittedAssignment.findMany();
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all submitted assignments');
            }
        }
    } 

    async getSubmittedAssignmentById(id: string): Promise<any> {
        try {
            return this.prismaService.submittedAssignment.findUnique({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve submitted assignment by id');
            }
        }
    }

    async getStudentSubmittedAssignment(submittedBy: number): Promise<any> {
        try {
            return this.prismaService.submittedAssignment.findMany({ where: {submittedBy} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all submitted assignments for this student');
            }
        }
    }

    async getSubmittedAssignments(assignmentId: string): Promise<any> {
        try {
            return this.prismaService.submittedAssignment.findMany({ where: {assignmentId} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve assignments submitted for this assignment');
            }
        }
    }

    async gradeSubmittedAssignment(id: string, gradeData: Prisma.SubmittedAssignmentUpdateInput): Promise<any> {
        try {
            return this.prismaService.submittedAssignment.update({ where: {id}, data: gradeData });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to grade submitted assignment');
            }
        }
    }

    async updateSubmittedAssignment(id: string, assignmentUpdates: Prisma.SubmittedAssignmentUpdateInput): Promise<any> {
        try {
            return this.prismaService.submittedAssignment.update({ where: {id}, data: assignmentUpdates });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to update submitted assignment for this student');
            }
        }
    }

    async deleteSubmittedAssignment(id: string): Promise<any> {
        try {
            return this.prismaService.submittedAssignment.delete({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error submitting assignment answers: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to delete submitted assignment for this student');
            }
        }
    }

}