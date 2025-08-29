/* eslint-disable @typescript-eslint/no-unused-vars */
import { Test, TestingModule } from '@nestjs/testing';
import * as fs from 'fs';
import * as ExcelJS from 'exceljs';
import { NotFoundException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { StudentsService } from '../../src/students/students.service';
import { DocumentService } from '../../src/documents/documents.service';
import { ExtensionsService } from '../../src/extensions/extensions.service';
import { Student } from '../../src/students/entities/student.entity';
import { Extension } from '../../src/extensions/entities/extensions.entity';
import { Document } from '../../src/documents/entities/document.entity';

describe('StudentsService', () => {
  let service: StudentsService;
  let studentsRepository: any;

  const mockWorkbook = {
    xlsx: {
      readFile: jest.fn().mockResolvedValue(undefined),
    },
    getWorksheet: jest.fn().mockReturnValue({
      eachRow: jest.fn((cb: any) => {
        cb(
          {
            getCell: jest.fn((index: number) => ({
              value: index === 1 ? '123' : 'Test Value',
            })),
          },
          2,
        );
      }),
    }),
  };

  jest.spyOn(ExcelJS, 'Workbook').mockImplementation(() => mockWorkbook as any);

  const mockDocumentsRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
  };

  const mockExtensionsRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
  };

  const mockDocumentService = { delete: jest.fn() };
  const mockExtensionsService = { delete: jest.fn() };

  const mockQueryBuilder = {
    leftJoinAndSelect: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    andWhere: jest.fn().mockReturnThis(),
    getOne: jest.fn().mockResolvedValue(null),
  };

  const mockStudentsRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
    createQueryBuilder: jest.fn(() => mockQueryBuilder),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StudentsService,
        {
          provide: getRepositoryToken(Student),
          useValue: mockStudentsRepository,
        },
        {
          provide: getRepositoryToken(Document),
          useValue: mockDocumentsRepository,
        },
        {
          provide: getRepositoryToken(Extension),
          useValue: mockExtensionsRepository,
        },
        { provide: DocumentService, useValue: mockDocumentService },
        { provide: ExtensionsService, useValue: mockExtensionsService },
      ],
    }).compile();

    service = module.get<StudentsService>(StudentsService);
    studentsRepository = module.get(getRepositoryToken(Student));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should load students from an Excel file and save them', async () => {
    const mockFilePath = './test/mockData/excel-pruebas-plata.xlsx';
    const mockWorkbookInstance = {
      xlsx: { readFile: jest.fn().mockResolvedValue(undefined) },
      getWorksheet: jest.fn().mockReturnValue({
        eachRow: jest.fn((options, cb) => {
          cb(
            {
              getCell: jest.fn((index) => ({
                value: index === 1 ? '123' : 'Test Value',
              })),
            },
            2,
          );
        }),
      }),
    };

    jest
      .spyOn(ExcelJS, 'Workbook')
      .mockImplementation(() => mockWorkbookInstance as any);
    mockStudentsRepository.save.mockResolvedValue(undefined);
    mockStudentsRepository.save.mockResolvedValue(undefined);

    await service.loadExcel(mockFilePath);

    expect(mockWorkbookInstance.xlsx.readFile).toHaveBeenCalledWith(
      mockFilePath,
    );
    expect(mockStudentsRepository.save).toHaveBeenCalled();
  });

  it('should return paginated students with filters', async () => {
    const filterPaginationDto = {
      page: 1,
      limit: 10,
      career: 'Engineering',
      search: 'John',
    };
    const mockStudentData = [{ id: 1, name: 'John Doe' }];
    const mockTotalCount = 1;

    const mockQueryBuilder = {
      leftJoinAndSelect: jest.fn().mockReturnThis(),
      take: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getManyAndCount: jest
        .fn()
        .mockResolvedValue([mockStudentData, mockTotalCount]),
    };

    jest
      .spyOn(studentsRepository, 'createQueryBuilder')
      .mockReturnValue(mockQueryBuilder);

    const result = await service.findAll(filterPaginationDto);

    expect(result.data).toEqual(mockStudentData);
    expect(result.meta.total).toEqual(mockTotalCount);
    expect(mockQueryBuilder.take).toHaveBeenCalledWith(
      filterPaginationDto.limit,
    );
  });

  it('should find a student by school_id', async () => {
    const term = '123';
    const mockStudent = { school_id: term, name: 'John Doe' };
    mockStudentsRepository.findOne.mockResolvedValue(mockStudent);

    const result = await service.findOne(term);

    expect(result).toEqual(mockStudent);
    expect(mockStudentsRepository.findOne).toHaveBeenCalledWith({
      where: { school_id: term },
      relations: ['documento', 'extension'],
    });
  });

  it('should throw NotFoundException if student is not found in findOne', async () => {
    studentsRepository.findOne.mockResolvedValue(null);

    const mockQueryBuilder = {
      leftJoinAndSelect: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      orWhere: jest.fn().mockReturnThis(),
      getOne: jest.fn().mockResolvedValue(null),
    };

    jest
      .spyOn(studentsRepository, 'createQueryBuilder')
      .mockReturnValue(mockQueryBuilder);

    await expect(service.findOne('invalid')).rejects.toThrow(NotFoundException);

    expect(mockQueryBuilder.leftJoinAndSelect).toHaveBeenCalledTimes(2);
    expect(mockQueryBuilder.where).toHaveBeenCalled();
    expect(mockQueryBuilder.getOne).toHaveBeenCalled();
  });

  it('should update a student', async () => {
    const term = '123';
    const updateStudentDto = { name: 'Jane Doe' };
    const existingStudent = { school_id: term, name: 'John Doe' };
    const updatedStudent = { ...existingStudent, ...updateStudentDto };

    mockStudentsRepository.findOne.mockResolvedValue(existingStudent);
    mockStudentsRepository.save.mockResolvedValue(updatedStudent);

    const result = await service.update(term, updateStudentDto);

    expect(result).toEqual(updatedStudent);
    expect(mockStudentsRepository.save).toHaveBeenCalledWith(updatedStudent);
  });

  it('should throw NotFoundException if student is not found in update', async () => {
    mockStudentsRepository.findOne.mockResolvedValue(null);

    await expect(service.update('invalid', {})).rejects.toThrow(
      NotFoundException,
    );
  });

  it('should create a student', async () => {
    const createStudentDto = {
      name: 'John Doe',
      school_id: '123',
      Flastname: '',
      Slastname: '',
      gender: '',
      career: '',
      startPeriod: 0,
      status: false,
    };
    const savedStudent = { id: '1', ...createStudentDto };

    mockStudentsRepository.create.mockReturnValue(createStudentDto);
    mockStudentsRepository.save.mockResolvedValue(savedStudent);

    const result = await service.create(createStudentDto);
    expect(result).toEqual(savedStudent);
    expect(mockStudentsRepository.create).toHaveBeenCalledWith(
      createStudentDto,
    );
    expect(mockStudentsRepository.save).toHaveBeenCalledWith(createStudentDto);
  });

  it('should update student status', async () => {
    const student = { id: '1', school_id: '123', status: false };
    mockStudentsRepository.findOne.mockResolvedValue(student);
    mockStudentsRepository.save.mockResolvedValue({
      ...student,
      status: true,
    });

    const result = await service.updateStatus('123', true);
    expect(result.status).toBe(true);
    expect(mockStudentsRepository.findOne).toHaveBeenCalledWith({
      where: { school_id: '123' },
    });
    expect(mockStudentsRepository.save).toHaveBeenCalledWith({
      ...student,
      status: true,
    });
  });

  it('should throw NotFoundException if student not found in updateStatus', async () => {
    mockStudentsRepository.findOne.mockResolvedValue(null);

    await expect(service.updateStatus('123', true)).rejects.toThrow(
      NotFoundException,
    );
  });

  it('should delete a student and associated documents/extensions', async () => {
    const student = {
      school_id: '123',
      documento: { id: 'doc1' },
      extension: { id: 'ext1' },
    };
    mockStudentsRepository.findOne.mockResolvedValue(student);
    mockStudentsRepository.delete.mockResolvedValue(undefined);
    mockDocumentService.delete.mockResolvedValue(undefined);
    mockExtensionsService.delete.mockResolvedValue(undefined);

    const result = await service.delete('123');
    expect(result).toEqual({ message: 'Estudiante eliminado correctamente' });
    expect(mockDocumentService.delete).toHaveBeenCalledWith('doc1');
    expect(mockExtensionsService.delete).toHaveBeenCalledWith('ext1');
    expect(mockStudentsRepository.delete).toHaveBeenCalledWith('123');
  });

  it('should throw NotFoundException if student not found in delete', async () => {
    mockStudentsRepository.findOne.mockResolvedValue(null);

    await expect(service.delete('123')).rejects.toThrow(NotFoundException);
  });
});
