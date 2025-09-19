import { Injectable } from '@nestjs/common';
import { SubmittedAssignmentRepository } from './submittedAssignment.repository';
import { CreateSubmittedAssignmentDto, GetSubmittedAssignmentByIdDto, GetSubmittedAssignmentsDto, GradeSubmittedAssignmentDto, UpdateSubmittedAssignmentDto, DeleteSubmittedAssignmentDto, GetStudentSubmittedAssignment } from './submittedAssignmentdto';

@Injectable()
export class SubmittedAssignmentService {
    constructor(private readonly submittedAssignmentRepository: SubmittedAssignmentRepository) {}

    async submitAssignment(assignmentAnswer: CreateSubmittedAssignmentDto): Promise<any> {

        try {
            if (!assignmentAnswer) {
                throw new Error('All fields are required');
            }

            const newAssignmentAns = await this.submittedAssignmentRepository.submitAssignment(assignmentAnswer);
            if (!newAssignmentAns) {
                return 'Assignment not submitted';
            }
            return newAssignmentAns;

        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error submitting assignment: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to submit assignment');
            }
        }

    }

    async getAllSubmittedAssignments(): Promise<any> {

        try {

            const submittedAssignments = await this.submittedAssignmentRepository.getAllSubmittedAssignments();
            if (!submittedAssignments || submittedAssignments.length === 0) {
                return 'No submitted assignment found';
            }
            return submittedAssignments;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving all submitted assignments: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all submitted assignments');
            }
        }

    }

    async getSubmittedAssignmentById(assignmentId: GetSubmittedAssignmentByIdDto): Promise<any> {

        try {

            if (!assignmentId) {
                throw new Error('Assignment id is required');
            }
            const id = String(assignmentId);
            const submittedAssignment = await this.submittedAssignmentRepository.getSubmittedAssignmentById(id);
            if (!submittedAssignment) {
                return 'Submitted assignment not found';
            } 
            return submittedAssignment;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving submitted assignment by id: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve submitted assignment by id');
            }
        }

    }

    async getStudentSubmittedAssignment(id: GetStudentSubmittedAssignment): Promise<any> {

        try {
            if (!id) {
                throw new Error('No student id provided');
            }
            const submittedBy = Number(id);
            const studentAssignments = await this.submittedAssignmentRepository.getStudentSubmittedAssignment(submittedBy);
            if (!studentAssignments || studentAssignments.length === 0) {
                return 'No submitted assignment found for this student';
            }
            return studentAssignments;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving assignments submitted by this student: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve assignments submitted by this student');
            }
        }

    }

    async getSubmittedAssignments(id: GetSubmittedAssignmentsDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('No assignment id provided');
            } 
            const assignmentId = String(id);
            const submittedAssignments = await this.submittedAssignmentRepository.getSubmittedAssignments(assignmentId);
            if (!submittedAssignments || submittedAssignments.length === 0) {
                return 'No assignments submitted for this course';
            }
            return submittedAssignments;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving answers submitted for this assignment: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all answers submitted for this assignment');
            }
        }

    }

    async gradeSubmittedAssignment(id: GetSubmittedAssignmentByIdDto, gradeData: GradeSubmittedAssignmentDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('No submitted assignment id provided');
            }
            console.log('Grade data: ', gradeData);
            if (!gradeData) {
                throw new Error('All fields are required');
            }
            const submittedId = String(id);
            const currentDate = new Date().toISOString();
            const status = 'Graded';
            gradeData.gradedAt = currentDate;
            gradeData.status = status;
            console.log('Grade data: ', gradeData);
            const grade = await this.submittedAssignmentRepository.gradeSubmittedAssignment(submittedId, gradeData);
            if (!grade) {
                return 'Assignment not graded';
            }
            return grade;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error grading submitted assignment: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to grade submitted assignment');
            }
        }

    }

    async updateSubmittedAssignment(id: GetSubmittedAssignmentByIdDto, assignmentUpdates: UpdateSubmittedAssignmentDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('No submitted assignment id provided')
            }
            if (!assignmentUpdates) {
                throw new Error('All fields are required');
            }
            const submittedId = String(id);
            const currentDate = new Date().toISOString();
            assignmentUpdates.gradedAt = currentDate;
            const updates = await this.submittedAssignmentRepository.updateSubmittedAssignment(submittedId, assignmentUpdates);
            if (!updates) {
                return 'Assignment not updated';
            }
            return updates;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error updating submitted assignment: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to update submitted assignment');
            }
        }

    }

    async deleteSubmittedAssignment(id: DeleteSubmittedAssignmentDto): Promise<any> {
        
        try {

            if (!id) {
                throw new Error('No assignment id provided');
            }
            const submittedId = String(id)
            const deleted = await this.submittedAssignmentRepository.deleteSubmittedAssignment(submittedId);
            if (!deleted) {
                return 'Assignment not deleted';
            }
            return deleted;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error deleting submitted assignment: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to delete submitted assignment');
            }
        }

    }

}