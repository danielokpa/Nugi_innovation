import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable() //Used Indicate that this class can be managed by the NestJS IoC container.
//Enable dependency injection for the class.
//Allow NestJS to manage the lifecycle of the class instance.
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    // defined a method called onModuleInit

    const maxRetries = 3; //This line defines a constant maxRetries and sets its value to 3,
    // which means the application will attempt to connect to the database up to 3 times if
    // the initial attempt fails.

    const initialDelay = 1000; // 1 second
    const maxDelay = 10000; // 10 seconds

    for (let retries = 0; retries < maxRetries; retries++) {
      //loop that iterates up to the maxRetries times
      //the retries variable keeps track of the current retry attempt
      try {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call
        await this.$connect();
        console.log('Database connected successfully');
        return;
      } catch (error) {
        console.error('Error connecting to database: ', error);

        //Implemented a retry mechanism with exponential backoff to connect to the database, to handle temporary connection issues.

        const delay = Math.min(initialDelay * Math.pow(2, retries), maxDelay);

        if (retries === maxRetries - 1) {
          console.error(
            'Failed to establish database connection after',
            maxRetries,
            error,
          );
        } else {
          console.log(`Retrying in ${delay}ms...`);
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    }
  }
}
