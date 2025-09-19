import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber } from 'class-validator';

export class CreateCourseDto {
    @ApiProperty({ description: 'Name of course being created', example: 'Web Development' })
    @IsString()
    name!: string;

    @ApiProperty({ description: 'Number of lessons in the course', example: 10 })
    @IsNumber()
    lessons!: number;

    @ApiProperty({ description: 'Duration of the course', example: '3 months' })
    @IsString()
    duration!: string;

    @ApiProperty({ description: 'Description of the course', example: 'Learn the basics of web development.' })
    @IsString()
    description!: string;

    @ApiProperty({ description: 'Image for the course', example: 'web_dev_image.jpg' })
    @IsString()
    image!: string;
}

export class GetCourseByIdDto {
    @ApiProperty({ description: 'ID of the course to retrieve', example: 1 })
    @IsNumber()
    id!: number;
}

export class GetCourseByNameDto {
    @ApiProperty({ description: 'Name of the course to retrieve', example: 'Web Development' })
    @IsString()
    name!: string;
}

export class UpdateCourseDto {
    @ApiProperty({ description: 'New name of course', example: 'Cybersecurity'})
    @IsString()
    name?: string;

    @ApiProperty({ description: 'New number of lessons for course', example: 20 })
    @IsNumber()
    lessons?: number;

    @ApiProperty({ description: 'New duration for course', example: '5 months' })
    @IsString()
    duration?: string;

    @ApiProperty({ description: 'New description for course', example: 'Learn the fundamentals of cybersecurity.' })
    @IsString()
    description?: string;

    @ApiProperty({ description: 'New image for course', example: 'cybersecurity_image.jpg' })
    @IsString()
    image?: string;
}

export class DeleteCourseDto {
    @ApiProperty({ description: 'ID of the course being deleted', example: 2 })
    @IsNumber()
    id!: number;
}