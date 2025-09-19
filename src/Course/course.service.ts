import { Injectable } from '@nestjs/common';
import { CourseRepository } from './course.repository';
import { CreateCourseDto, UpdateCourseDto } from './coursedto';

@Injectable()
export class CourseService {
    constructor(private readonly courseRepository: CourseRepository) {}

    async createCourse(courseData: CreateCourseDto): Promise<any> {

        try {
            if (!courseData) {
                throw new Error('All fields are required');
            }

            const course = await this.courseRepository.createCourse(courseData);
            if (!course) {
                return 'No course created';
            } 
            return course;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error creating new course: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to create course');
            }
        }
    }

    async getAllCourses(): Promise<any>  {

        try {
            const courses = await this.courseRepository.getAllCourses();
            if (!courses || courses.length === 0) {
                return 'No course found';
            }
            return courses;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving all courses: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve all courses');
            }
        }

    }

    async getCourseById(id: number): Promise<any>  {

        try {
            if (!id) {
                throw new Error('No course Id provided');
            }
            const course = await this.courseRepository.getCourseById(id);
            if (!course) {
                return 'No course found';
            } 
            return course;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving course by id: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve course by id');
            }
        }

    }

    async getCourseByName(name: string): Promise<any> {

        try {
            if (!name) {
                throw new Error('No course name provided');
            }
            const course = await this.courseRepository.getCourseByName(name);
            if (!course || course.length === 0) {
                return 'No courses found';
            }
            return course;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error retrieving course by name: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to retrieve course by name');
            }
        }

    }
    
    async updateCourseDetails(id: number, courseUpdate: UpdateCourseDto): Promise<any> {

        try {
            if (!id) {
                throw new Error('No course id provided');
            }
            if (!courseUpdate) {
                throw new Error('No update specified');
            }

            const updates = await this.courseRepository.updateCourseDetails(id, courseUpdate);
            if (!updates) {
                throw new Error('No update completed');
            }
            return updates;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error updating course details: ${error.message}`);
            } else {
                throw new Error('An unknown error occurred while attempting to update course details');
            }
        }

    }

    async deleteCourse(id: number): Promise<any> {

        try {
            if (!id) {
                throw new Error('No course id provided');
            }
            const deleted = await this.courseRepository.deleteCourse(id);
            if (!deleted) {
                throw new Error('Course not deleted');
            }
            return deleted;
        } catch (error: any) {
            if (error instanceof Error) {
                throw new Error(`Error deleting course: ${error.message}`);
            } else {
                throw new Error('An unknowm error occurred while attempting to delete course');
            }
        }
    }

}


// model Course {
//   id            Int           @id @default(autoincrement())
//   name          String        @unique
//   lessons       Int           
//   duration      String        
//   description   String        @db.Text
//   image         String?       @db.VarChar(255)
//   enrollments   Enrollment[]  
// }

// model Enrollment {
//   id            String        @id @default(cuid())
//   course        Course        @relation(fields: [courseId], references: [id])
//   courseId      Int           
//   student       User          @relation(fields: [userId], references: [id])
//   userId        Int           
//   enrolledAt    DateTime      @default(now())
//   @@unique([courseId, userId])
// }