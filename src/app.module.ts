import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';
import { userController } from './User/user.controller';
import { UserService } from './User/user.service';
import { UserRepository } from './User/user.repository';
import { AuthController } from './Auth/auth.controller';
import { Auth_Service } from './Auth/auth.service';
import { AuthService } from './middleware/auth.service';
import { RevokedController } from './RevokedToken/revoked.controller';
import { RevokedTokenRepository } from './RevokedToken/revoked.repository';
import { RevokedTokenService } from './RevokedToken/revoked.service';
import { CourseController } from './Course/course.controller';
import { CourseService } from './Course/course.service';
import { CourseRepository } from './Course/course.repository';
import { EnrollmentRepository } from './Enrollment/enrollment.repository';
import { EnrollmentService } from './Enrollment/enrollment.service';
import { EnrollmentControlller } from './Enrollment/enrollment.controller';
import { MailService } from './Utility/Mail/mail.service';
import { AssignmentRepository } from './Assignment/assignment.repository';
import { AssignmentService } from './Assignment/assignment.service';
import { AssignmentController } from './Assignment/assignment.controller';
import { SubmittedAssignmentController } from './SubmittedAssignment/submittedAssignment.controller';
import { SubmittedAssignmentRepository } from './SubmittedAssignment/submittedAssignment.repository';
import { SubmittedAssignmentService } from './SubmittedAssignment/submittedAssignment.service';
import { ReportRepository } from './Report/report.repository';
import { ReportService } from './Report/report.service';
import { ReportController } from './Report/report.controller';
import { AttendanceRepository } from './Attendance/attendance.repository';
import { AttendanceService } from './Attendance/attendance.service';
import { AttendanceController } from './Attendance/attendance.controller';


@Module({
  imports: [],
  controllers: [AppController, userController, AuthController, RevokedController, CourseController, EnrollmentControlller, AssignmentController, SubmittedAssignmentController, ReportController, AttendanceController],
  providers: [
    AppService,
    PrismaService,
    UserService,
    UserRepository,
    AuthService,
    Auth_Service,
    RevokedTokenRepository,
    RevokedTokenService,
    CourseRepository,
    CourseService,
    EnrollmentRepository,
    EnrollmentService,
    MailService,
    AssignmentRepository,
    AssignmentService,
    SubmittedAssignmentRepository,
    SubmittedAssignmentService,
    ReportRepository,
    ReportService,
    AttendanceRepository,
    AttendanceService
  ],
  exports: [PrismaService],
})
export class AppModule {}
