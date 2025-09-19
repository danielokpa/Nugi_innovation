import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CourseRepository {
    constructor(private readonly prismaService: PrismaService) {}

    async createCourse(courseData: Prisma.CourseCreateInput) {

        try {
            return await this.prismaService.course.create({ data: courseData });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error creating course: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error creating course: ${error.message}`);
            } else {
                throw new Error('Unknown error creating course');
            }
        }

    }

    async getAllCourses() {

        try {
            return this.prismaService.course.findMany();
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving all courses: ${error.message}`);
            }  else if (error instanceof Error) {
                throw new Error(`Error retrieving all courses: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred when retrieving all courses');
            }
        }

    }

    async getCourseById(id: number) {

        try {
            return this.prismaService.course.findUnique({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving course by id: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving course by id: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred when retrieving course by id');
            }
        }
    }
 
    async getCourseByName(name: string) {

        try {
            return this.prismaService.course.findMany({ where: {name} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error retrieving course(s) by name: ${error.name}`);
            } else if (error instanceof Error) {
                throw new Error(`Error retrieving course by name: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred when retrieving course by name');
            }
        }

    }

    async updateCourseDetails(id: number, courseUpdates: Prisma.CourseUpdateInput) {

        try {
            return this.prismaService.course.update({ where: {id}, data: courseUpdates });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error updating course details: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error updating course details: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while updating course details');
            }
        }

    }

    async deleteCourse(id: number) {

        try {
            return this.prismaService.course.delete({ where: {id} });
        } catch (error: any) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                throw new Error(`Error deleting course: ${error.message}`);
            } else if (error instanceof Error) {
                throw new Error(`Error deleting course: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while deleting course');
            }
        }
        
    }
}
