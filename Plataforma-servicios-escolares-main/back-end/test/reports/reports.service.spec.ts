/* eslint-disable @typescript-eslint/no-unused-vars */
import { Test, TestingModule } from '@nestjs/testing';
import { StudentsService } from '../../src/students/students.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Student } from '../../src/students/entities/student.entity';
import { Document } from '../../src/documents/entities/document.entity';
import { DocumentService } from '../../src/documents/documents.service';
import { ExtensionsService } from '../../src/extensions/extensions.service';
import { NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as PDFDocument from 'pdfkit';
import { Response } from 'express';
import { Extension } from '../../src/extensions/entities/extensions.entity';
import { ReportService } from '../../src/reports/reports.service';

jest.mock('app-root-path', () => {
  return {
    path: __dirname,
    resolve: () => __dirname,
    require: jest.fn(),
  };
});

jest.mock('fs');
jest.mock('path');
jest.mock('pdfkit');

describe('ReportService', () => {
  let service: ReportService;
  let studentsService: StudentsService;
  let mockStudentRepository;
  let mockDocumentRepository;
  let mockExtensionRepository;
  let mockDocumentService;
  let mockExtensionsService;
  let mockFs: jest.Mocked<typeof fs>;
  let mockPath: jest.Mocked<typeof path>;
  let mockPDFDocument: jest.Mocked<typeof PDFDocument>;

  beforeEach(async () => {
    mockStudentRepository = {
      findOne: jest.fn(),
    };

    const mockStudentsService = {
      findOne: jest.fn(),
    };

    mockDocumentRepository = {};

    mockExtensionRepository = {};

    mockDocumentService = {};

    mockExtensionsService = {};

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReportService,
        {
          provide: StudentsService,
          useValue: mockStudentsService,
        },
        {
          provide: getRepositoryToken(Student),
          useValue: mockStudentRepository,
        },
        {
          provide: getRepositoryToken(Document),
          useValue: mockDocumentRepository,
        },
        {
          provide: getRepositoryToken(Extension),
          useValue: mockExtensionRepository,
        },
        {
          provide: DocumentService,
          useValue: mockDocumentService,
        },
        {
          provide: ExtensionsService,
          useValue: mockExtensionsService,
        },
      ],
    }).compile();

    service = module.get<ReportService>(ReportService);
    studentsService = module.get<StudentsService>(StudentsService);

    mockFs = fs as jest.Mocked<typeof fs>;
    mockPath = path as jest.Mocked<typeof path>;
    mockPDFDocument = PDFDocument as jest.Mocked<typeof PDFDocument>;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('generateStudentReport', () => {
    it('debería generar un informe de estudiante cuando el estudiante existe', async () => {
      const studentId = '12345';
      const student = {
        name: 'Juan',
        Flastname: 'Pérez',
        Slastname: 'Gómez',
        school_id: '12345',
        career: 'Ingeniería',
        correo: 'juan@example.com',
        gender: 'M',
        startPeriod: 3242,
        status: true,
        imms: true,
        documento: null,
        extension: null,
      };

      const res = {
        setHeader: jest.fn(),
      } as unknown as Response;

      // Mock de studentsService.findOne
      jest.spyOn(studentsService, 'findOne').mockResolvedValue(student);

      // Mock de path.resolve
      mockPath.resolve.mockReturnValue('../../assets/upqroo-logo.svg');

      // Mock de fs.existsSync
      mockFs.existsSync.mockReturnValue(true);

      const mockDoc = {
        page: {
          width: 595.28,
        },
        image: jest.fn().mockReturnThis(),
        fontSize: jest.fn().mockReturnThis(),
        fillColor: jest.fn().mockReturnThis(),
        text: jest.fn().mockReturnThis(),
        moveDown: jest.fn().mockReturnThis(),
        save: jest.fn().mockReturnThis(),
        restore: jest.fn().mockReturnThis(),
        end: jest.fn(),
        pipe: jest.fn(),
      };
      (PDFDocument as unknown as jest.Mock).mockReturnValue(mockDoc);

      await service.generateStudentReport(studentId, res);

      expect(studentsService.findOne).toHaveBeenCalledWith(studentId);
      expect(mockPath.resolve).toHaveBeenCalledWith(
        'C:\\Users\\USER\\Desktop\\plataforma-servicios-escolares\\back-end\\src\\reports',
        '../../assets/upqroo-logo.svg',
      );
      expect(mockFs.existsSync).toHaveBeenCalledWith(
        '../../assets/upqroo-logo.svg',
      );
      expect(mockDoc.image).toHaveBeenCalled();
      expect(mockDoc.pipe).toHaveBeenCalledWith(res);
      expect(res.setHeader).toHaveBeenCalledTimes(2);
    });

    it('debería lanzar NotFoundException si el estudiante no existe', async () => {
      const studentId = '12345';
      const res = {} as Response;

      (studentsService.findOne as jest.Mock).mockResolvedValue(null);

      await expect(
        service.generateStudentReport(studentId, res),
      ).rejects.toThrow(NotFoundException);

      expect(studentsService.findOne).toHaveBeenCalledWith(studentId);
    });

    it('debería manejar el caso cuando el logo no existe', async () => {
      const studentId = '12345';
      const student = {
        name: 'Juan',
        Flastname: 'Pérez',
        Slastname: 'Gómez',
        school_id: '12345',
        career: 'Ingeniería',
        correo: 'juan@example.com',
        gender: 'M',
        startPeriod: 3242,
        status: true,
        imms: true,
        documento: {
          actNac: true,
          bachilleratoCert: false,
        },
      };

      const res = {
        setHeader: jest.fn(),
      } as unknown as Response;

      (studentsService.findOne as jest.Mock).mockResolvedValue(student);
      mockPath.resolve.mockReturnValue('/path/to/logo.svg');
      mockFs.existsSync.mockReturnValue(false);

      const mockDoc = {
        image: jest.fn().mockReturnThis(),
        fontSize: jest.fn().mockReturnThis(),
        fillColor: jest.fn().mockReturnThis(),
        text: jest.fn().mockReturnThis(),
        moveDown: jest.fn().mockReturnThis(),
        save: jest.fn().mockReturnThis(),
        restore: jest.fn().mockReturnThis(),
        end: jest.fn(),
        pipe: jest.fn(),
      };
      (PDFDocument as unknown as jest.Mock).mockReturnValue(mockDoc);

      const consoleErrorSpy = jest
        .spyOn(console, 'error')
        .mockImplementation(() => {});

      await service.generateStudentReport(studentId, res);

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Logo no encontrado en la ruta:',
        '/path/to/logo.svg',
      );
      expect(mockDoc.image).not.toHaveBeenCalled();
      consoleErrorSpy.mockRestore();
    });
  });
});
