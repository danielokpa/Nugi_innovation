import { Injectable } from '@nestjs/common';
import { AssignmentRepository } from './assignment.repository';
import { CreateAssignmentDto, GetCourseAssignmentsDto, GetTeacherAssignmentsDto, UpdateAssignmentDto, DeleteAssignmentDto, GetAssignmentByIdDto } from './assignmentdto';

@Injectable()
export class AssignmentService {
    constructor(private readonly assignmentRepository: AssignmentRepository) {}

    async createAssignment(assignmentData: CreateAssignmentDto): Promise<any> {

        try {
            if (!assignmentData) {
                throw new Error('All fields are required');
            }
            const createdBy = Number(assignmentData.createdBy);
            const courseId = Number(assignmentData.courseId);
            assignmentData.dueDate = new Date(assignmentData.dueDate).toISOString();
            assignmentData.createdBy = createdBy;
            assignmentData.courseId = courseId;
            console.log('Data types: ', typeof(assignmentData.createdBy, '__', typeof(assignmentData.courseId)));
            const newAssignment = await this.assignmentRepository.createAssignment(assignmentData);
            if (!newAssignment) {
                return 'Assignment not created';
            }
            return newAssignment;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error creating new assignment: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to create new assignment');
            }
        }

    }

    async getAllAssignments(): Promise<any> {
        try {
            const assignments = await this.assignmentRepository.getAllAssignments();
            if (!assignments) {
                return 'No assignment found';
            }
            return assignments;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving assignment by id: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve assignment by id')
            }
        }
        
    }

    async getAssignmentById(id: GetAssignmentByIdDto): Promise<any> {
        try {
            const assignmentId = String(id);
            if (!id) {
                throw new Error('Assignment id not provided');
            }
            const assignment = await this.assignmentRepository.getAssignmentById(assignmentId);
            if (!assignment) {
                return 'No assignment found';
            }
            return assignment;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving assignment by id: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve assignment by id')
            }
        }

    }

    async getCourseAssignments(id: GetCourseAssignmentsDto): Promise<any> {
        try {
            if (!id) {
                throw new Error('Course id not provided');
            }
            const courseId = Number(id);
            const courseAssignments = await this.assignmentRepository.getCourseAssignments(courseId);
            if (!courseAssignments) {
                return 'No assignments found for this course';
            }
            return courseAssignments;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving assignments for this course: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve assignments for this course');
            }
        }

    }

    async getTeacherAssignment(id: GetTeacherAssignmentsDto): Promise<any> {
        try {
            if (!id) {
                throw new Error('Teacher id not provided');
            }
            const teacherId = Number(id);
            const teacherAssignments = await this.assignmentRepository.getTeacherAssignments(teacherId);
            if (!teacherAssignments) {
                return 'No assignments found for this teacher';
            }
            return teacherAssignments;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving teacher's assignments: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve assignments for this teacher');
            }
        }

    }

    async updateAssignmentDetails(id: GetAssignmentByIdDto, assignmentUpdates: UpdateAssignmentDto): Promise<any> {
        try {
            const assignmentId = String(id);
            if (!assignmentUpdates) {
                throw new Error('No update specified');
            }
            if (assignmentUpdates.dueDate) {
                assignmentUpdates.dueDate = new Date(assignmentUpdates.dueDate).toISOString();
            }
            const updates = await this.assignmentRepository.updateAssignmentDetails(assignmentId, assignmentUpdates);
            if (!updates) {
                return 'Update not completed';
            }
            return updates;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error updating assignment details: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to update assignment details')
            }
        }

    }

    async deleteAssignment(id: DeleteAssignmentDto): Promise<any> {
        try {
            if (!id) {
                throw new Error('No id provided');
            }
            const assignmentId = String(id);

            const deleted = await this.assignmentRepository.deleteAssignment(assignmentId);
            if (!deleted) {
                return 'Assignment not deleted';
            }
            return deleted;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error deleting assignment: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to delete assignment');
            }
        }

    }

}