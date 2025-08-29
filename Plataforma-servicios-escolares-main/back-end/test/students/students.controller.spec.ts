import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { StudentsController } from '../../src/students/students.controller';
import { CreateStudentDto } from '../../src/students/dto/create-student.dto';
import { StudentsService } from '../../src/students/students.service';
import { UpdateStudentDto } from '../../src/students/dto/update-student.dto';
import { AuthGuard } from '../../src/users/guards/auth.guard';
import { RolesGuard } from '../../src/users/guards/roles.guard';

describe('StudentsController', () => {
  let app: INestApplication;
  const studentsService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    loadExcel: jest.fn(),
    update: jest.fn(),
    updateStatus: jest.fn(),
    updateImms: jest.fn(),
    delete: jest.fn(),
  };

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StudentsController],
      providers: [
        {
          provide: StudentsService,
          useValue: studentsService,
        },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/GET students - findAll', async () => {
    studentsService.findAll.mockResolvedValue(['student1', 'student2']);
    const response = await request(app.getHttpServer())
      .get('/students')
      .expect(200);

    expect(response.body).toEqual(['student1', 'student2']);
    expect(studentsService.findAll).toHaveBeenCalled();
  });

  it('/GET students/:term - findOne', async () => {
    studentsService.findOne.mockResolvedValue({ name: 'John Doe' });
    const response = await request(app.getHttpServer())
      .get('/students/1')
      .expect(200);

    expect(response.body).toEqual({ name: 'John Doe' });
    expect(studentsService.findOne).toHaveBeenCalledWith('1');
  });

  it('/POST students - create', async () => {
    const createStudentDto: CreateStudentDto = {
      name: 'John Doe',
      school_id: '',
      Flastname: '',
      Slastname: '',
      gender: '',
      career: '',
      startPeriod: 0,
      status: false,
    };
    studentsService.create.mockResolvedValue(createStudentDto);
    const response = await request(app.getHttpServer())
      .post('/students')
      .send(createStudentDto)
      .expect(201);

    expect(response.body).toEqual(createStudentDto);
    expect(studentsService.create).toHaveBeenCalledWith(createStudentDto);
  });

  it('/POST students/load - importData', async () => {
    studentsService.loadExcel.mockResolvedValue(undefined);
    const response = await request(app.getHttpServer())
      .post('/students/load')
      .attach('file', Buffer.from('dummy file content'), {
        filename: 'test.xlsx',
      })
      .expect(201);

    expect(response.body).toEqual({ message: 'Data imported successfully' });
    expect(studentsService.loadExcel).toHaveBeenCalled();
  });

  it('/PATCH students/:term - update', async () => {
    const updateStudentDto: UpdateStudentDto = { name: 'John Updated' };
    studentsService.update.mockResolvedValue(updateStudentDto);
    const response = await request(app.getHttpServer())
      .patch('/students/1')
      .send(updateStudentDto)
      .expect(200);

    expect(response.body).toEqual(updateStudentDto);
    expect(studentsService.update).toHaveBeenCalledWith('1', updateStudentDto);
  });

  it('/PATCH students/:term/status - updateStatus', async () => {
    studentsService.updateStatus.mockResolvedValue({ status: true });
    const response = await request(app.getHttpServer())
      .patch('/students/1/status')
      .send({ status: true })
      .expect(200);

    expect(response.body).toEqual({ status: true });
    expect(studentsService.updateStatus).toHaveBeenCalledWith('1', true);
  });

  it('/PATCH students/:term/imms - updateImms', async () => {
    studentsService.updateImms.mockResolvedValue({ imms: true });
    const response = await request(app.getHttpServer())
      .patch('/students/1/imms')
      .send({ imms: true })
      .expect(200);

    expect(response.body).toEqual({ imms: true });
    expect(studentsService.updateImms).toHaveBeenCalledWith('1', true);
  });

  it('/DELETE students/:term - delete', async () => {
    studentsService.delete.mockResolvedValue({
      message: 'Deleted successfully',
    });
    const response = await request(app.getHttpServer())
      .delete('/students/1')
      .expect(200);

    expect(response.body).toEqual({ message: 'Deleted successfully' });
    expect(studentsService.delete).toHaveBeenCalledWith('1');
  });
});
