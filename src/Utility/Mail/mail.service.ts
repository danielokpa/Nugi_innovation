import { Injectable } from '@nestjs/common';
import { createUserDto } from '../../User/userdto';
import { CreateCourseDto } from '../../Course/coursedto';
import nodemailer from 'nodemailer';

@Injectable()
export class MailService {
    private transporter: nodemailer.Transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: {
                type: 'LOGIN',
                user: 'bisongbest04@gmail.com',
                pass: 'mnggtfnjovlvkhku'
            }
        })
    }


    async sendEnrollmentMail( userData: createUserDto, courseData: CreateCourseDto) {
        const mailOptions = {
        from: 'bisongbest04@gmail.com',
        to: userData.email,
        subject: `Course Enrollment for ${userData.fullname}`,
        html: `
                <h2 style="text-align: center;">Course enrollment</h2>
                <p style="text-align: center;">Dear ${userData.fullname}, you have been enrolled for the ${courseData.name} course.<br>
                    We expect you make necessary preparations to aid you begin your studies.
                </p>`
        };

        try {
            await this.transporter.sendMail(mailOptions);
            console.log('Email sent successfully!');
            return true;
        } catch (error: any) {
            if (error instanceof Error) {
                console.error(`Error sending enrollment mail: ${error.message}`)
            } else {
                console.error(`An unknown error occurred while attempting to send mail sending email: ${ error.message}`);
            }
        }
        
    }

}