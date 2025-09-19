import { Injectable } from '@nestjs/common';
import { EnrollmentRepository } from './enrollment.repository';
import { CreateEnrollmentDto } from './enrollmentdto';
import { UserService } from '../User/user.service';
import { CourseService } from '../Course/course.service';
import { MailService } from '../Utility/Mail/mail.service';

@Injectable()
export class EnrollmentService {
    constructor(private readonly enrollmentRepository: EnrollmentRepository, private readonly userService: UserService, private readonly courseService: CourseService, private readonly mailService: MailService) {}

    async createEnrollment(enrollmentData: CreateEnrollmentDto): Promise<any> {

        try {
            if (!enrollmentData) {
                throw new Error('Enrollment data is required');
            }
            const newEnrollment = await this.enrollmentRepository.createEnrollment(enrollmentData);
            if (!newEnrollment) {
                throw new Error('Student not enrolled in course');
            }
            //get user data
            const userData: any = await this.userService.getUserById(enrollmentData.userId);
            if (!userData) {
                throw new Error('User does found');
            }
            const courseData = await this.courseService.getCourseById(enrollmentData.courseId);
            if (!courseData) {
                throw new Error('Course not found');
            } 

            const isEmailSent = await this.mailService.sendEnrollmentMail(userData, courseData);
            console.log('Sent email: ', isEmailSent);

            return newEnrollment;
        } catch (error: any) {
            if (error instanceof Error) {
                console.error(`Error creating enrollment: ${error.message}`)
                throw new Error(`Error creating enrollment: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attemping to create enrollment');
            }
        }

    }

    async getAllEnrollments(): Promise<any> {

        try {
            const enrollments = await this.enrollmentRepository.getAllEnrollments();
            if (!enrollments || enrollments.length === 0) {
                throw new Error('No enrollment found');
            }

            return enrollments;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving all enrollments: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all enrollments');
            }
        }

    }

    async getEnrollmentById(id: string): Promise<any> {

        try {
            const enrollment = await this.enrollmentRepository.getEnrollmentById(id);
            if (!enrollment) {
                throw new Error('Enrollment not found');
            }

            return enrollment;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving enrollment by id: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve enrollment by id');
            }
        }

    }

    async getCourseEnrollments(courseId: number): Promise<any> {

        try {
            if (!courseId) {
                throw new Error('No course id provided');
            }
            const courseEnrollments = await this.enrollmentRepository.getEnrollmentForCourse(courseId);
            if (!courseEnrollments || courseEnrollments.length === 0) {
                throw new Error('No enrollments found for this course');
            }

            return courseEnrollments;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving enrollments for this course: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve enrollments for this course');
            }
        }

    }

    async getStudentEnrollments(studentId: number): Promise<any> {

        try {
            if (!studentId) {
                throw new Error('No student id provided');
            }
            const studentEnrollments = await this.enrollmentRepository.getEnrollmentsForStudent(studentId);
            if (!studentEnrollments || studentEnrollments.length === 0) {
                throw new Error('No enrollments found for this student');
            } 

            return studentEnrollments;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving enrollments for this student: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve enrollments for this student');
            }
        }

    }

    async deleteEnrollment(id: string): Promise<any> {

        try {
            if (!id) {
                throw new Error('No enrollment id provided');
            }
            const deleted = await this.enrollmentRepository.deleteEnrollment(id);
            if (!deleted) {
                throw new Error('No enrollment deleted');
            }

            return deleted;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error deleting enrollment: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to delete enrollment');
            }
        }

    }

}