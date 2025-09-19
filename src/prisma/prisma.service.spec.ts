import { Test, TestingModule } from '@nestjs/testing'; // import test and testing modules that provide utilities for testing nextjs applications
import { PrismaService } from './prisma.service';

//describe the test suite, describe function is used to define the test suite,'PrismaService' is the name of the test suite
describe('PrismaService', () => {
  //set up testing module
  let service: PrismaService;

  beforeEach(async () => {
    //beforeEach function is used to setup the test module before eash test is run
    const module: TestingModule = await Test.createTestingModule({
      //this function(Test.createTestingModule) is used to create a test module that includes the prisma service provider
      providers: [PrismaService],
    }).compile(); //compile the test module

    service = module.get<PrismaService>(PrismaService); //service variable is assigned the instance of PrismaService from the test module
  });

  //The it function is used to define a test.
  it('should be defined', () => {
    //The string 'should be defined' is the name of the test.
    expect(service).toBeDefined(); //The expect function is used to assert that the service variable is defined.
  });

  //This test checks that the onModuleInit method of PrismaService calls the $connect method to connect to the database.
  it('should connect to the database on module init', async () => {
    const connectSpy = jest.spyOn(service, '$connect'); //The jest.spyOn function is used to create a spy for the $connect method, which allows us to track how many times it is called.
    await service.onModuleInit(); //The onModuleInit method is called on the service instance.

    expect(connectSpy).toHaveBeenCalledTimes(1); //The expect function is used to assert that the $connect method was called once.
  });
});
