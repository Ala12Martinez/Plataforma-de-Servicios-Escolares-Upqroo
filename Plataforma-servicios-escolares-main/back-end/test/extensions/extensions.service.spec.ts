/* eslint-disable @typescript-eslint/no-unused-vars */
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Student } from 'src/students/entities/student.entity';
import { Repository } from 'typeorm';
import {
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import * as fs from 'fs';
import { ExtensionStatus } from '../../src/common/enum/status.enum';
import { CreateExtensionDto } from '../../src/extensions/dto';
import { Extension } from '../../src/extensions/entities/extensions.entity';
import { ExtensionsService } from '../../src/extensions/extensions.service';

jest.mock('fs');

describe('ExtensionsService', () => {
  let service: ExtensionsService;
  let studentRepository: Repository<Student>;
  let extensionRepository: Repository<Extension>;

  const mockStudentRepository = {
    findOne: jest.fn(),
  };

  const mockExtensionRepository = {
    find: jest.fn(),
    findOne: jest.fn(),
    save: jest.fn(),
    delete: jest.fn(),
  };

  const mockFs = fs as jest.Mocked<typeof fs>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExtensionsService,
        {
          provide: getRepositoryToken(Student),
          useValue: mockStudentRepository,
        },
        {
          provide: getRepositoryToken(Extension),
          useValue: mockExtensionRepository,
        },
      ],
    }).compile();

    service = module.get<ExtensionsService>(ExtensionsService);
    studentRepository = module.get<Repository<Student>>(
      getRepositoryToken(Student),
    );
    extensionRepository = module.get<Repository<Extension>>(
      getRepositoryToken(Extension),
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('checkExtensionsStatus', () => {
    it('debería actualizar el estado de extensiones expiradas', async () => {
      const now = new Date();
      const extensions = [
        {
          id: 1,
          expirationDate: new Date(now.getTime() - 1000),
          status: ExtensionStatus.ACTIVE,
        },
        {
          id: 2,
          expirationDate: new Date(now.getTime() + 100000),
          status: ExtensionStatus.ACTIVE,
        },
      ];
      mockExtensionRepository.find.mockResolvedValue(extensions);
      mockExtensionRepository.save.mockResolvedValue(undefined);

      await service.checkExtensionsStatus();

      expect(mockExtensionRepository.find).toHaveBeenCalled();
      expect(mockExtensionRepository.save).toHaveBeenCalledTimes(1);
      expect(extensions[0].status).toBe(ExtensionStatus.EXPIRED);
    });

    it('debería manejar errores al obtener extensiones', async () => {
      mockExtensionRepository.find.mockRejectedValue(new Error('DB error'));
      const consoleErrorSpy = jest
        .spyOn(console, 'error')
        .mockImplementation(() => {});

      await service.checkExtensionsStatus();

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Error al verificar el estado de las extensiones:',
        expect.any(Error),
      );
    });
  });

  describe('create', () => {
    it('debería crear y retornar una nueva extensión', async () => {
      const createExtensionDto: CreateExtensionDto = {
        expirationDate: new Date(),
        student: '12345',
        documentUrl: '',
      };

      const mockFile = {
        path: 'uploads/documents/document-12345.pdf',
      } as Express.Multer.File;

      const student = { id: 1, school_id: '12345' } as unknown as Student;
      const newExtension = {
        id: 1,
        expirationDate: createExtensionDto.expirationDate,
        documentUrl: mockFile.path,
        status: ExtensionStatus.ACTIVE,
        student,
      };

      mockStudentRepository.findOne.mockResolvedValue(student);
      mockExtensionRepository.save.mockResolvedValue(newExtension);

      const result = await service.create(createExtensionDto, mockFile);

      expect(result).toEqual(newExtension);
      expect(mockStudentRepository.findOne).toHaveBeenCalledWith({
        where: { school_id: createExtensionDto.student },
      });
      expect(mockExtensionRepository.save).toHaveBeenCalledWith({
        expirationDate: createExtensionDto.expirationDate,
        documentUrl: mockFile.path,
        status: ExtensionStatus.ACTIVE,
        student,
      });
    });

    it('debería lanzar NotFoundException si el estudiante no existe', async () => {
      const createExtensionDto: CreateExtensionDto = {
        expirationDate: new Date(),
        student: '12345',
        documentUrl: '',
      };
      const mockFile = {
        path: 'uploads/documents/document-12345.pdf',
      } as Express.Multer.File;

      mockStudentRepository.findOne.mockResolvedValue(null);

      await expect(
        service.create(createExtensionDto, mockFile),
      ).rejects.toThrow(NotFoundException);
      expect(mockStudentRepository.findOne).toHaveBeenCalledWith({
        where: { school_id: createExtensionDto.student },
      });
    });

    it('debería manejar errores y eliminar el archivo si falla al guardar', async () => {
      const createExtensionDto: CreateExtensionDto = {
        expirationDate: new Date(),
        student: '12345',
        documentUrl: '',
      };
      const mockFile = {
        path: 'uploads/documents/document-12345.pdf',
      } as Express.Multer.File;
      const student = { id: 1, school_id: '12345' } as unknown as Student;

      mockStudentRepository.findOne.mockResolvedValue(student);
      mockExtensionRepository.save.mockRejectedValue(new Error('DB error'));
      mockFs.unlinkSync.mockImplementation(() => {});

      await expect(
        service.create(createExtensionDto, mockFile),
      ).rejects.toThrow(InternalServerErrorException);

      expect(mockFs.unlinkSync).toHaveBeenCalledWith(mockFile.path);
    });
  });

  describe('findAll', () => {
    it('debería retornar todas las extensiones', async () => {
      const extensions = [
        { id: 1, student: {}, status: ExtensionStatus.ACTIVE },
        { id: 2, student: {}, status: ExtensionStatus.EXPIRED },
      ];
      mockExtensionRepository.find.mockResolvedValue(extensions);

      const result = await service.findAll();

      expect(result).toEqual(extensions);
      expect(mockExtensionRepository.find).toHaveBeenCalledWith({
        relations: ['student'],
      });
    });

    it('debería lanzar NotFoundException si no hay extensiones', async () => {
      mockExtensionRepository.find.mockResolvedValue([]);

      await expect(service.findAll()).rejects.toThrow(NotFoundException);
    });

    it('debería manejar errores al obtener extensiones', async () => {
      mockExtensionRepository.find.mockRejectedValue(new Error('DB error'));

      await expect(service.findAll()).rejects.toThrow(NotFoundException);
    });
  });

  describe('findOne', () => {
    it('debería retornar una extensión por ID', async () => {
      const extensionId = 1;
      const extension = {
        id: extensionId,
        student: {},
        status: ExtensionStatus.ACTIVE,
      };
      mockExtensionRepository.findOne.mockResolvedValue(extension);

      const result = await service.findOne(extensionId);

      expect(result).toEqual(extension);
      expect(mockExtensionRepository.findOne).toHaveBeenCalledWith({
        where: { id: extensionId },
        relations: ['student'],
      });
    });

    it('debería lanzar NotFoundException si la extensión no existe', async () => {
      const extensionId = 1;
      mockExtensionRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne(extensionId)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('debería manejar errores al obtener la extensión', async () => {
      mockExtensionRepository.findOne.mockRejectedValue(new Error('DB error'));

      await expect(service.findOne(1)).rejects.toThrow(NotFoundException);
    });
  });

  describe('delete', () => {
    it('debería eliminar la extensión y su archivo asociado', async () => {
      const extensionId = 1;
      const extension = {
        id: extensionId,
        documentUrl: 'uploads/documents/document-12345.pdf',
      };

      mockExtensionRepository.findOne.mockResolvedValue(extension);
      mockFs.existsSync.mockReturnValue(true);
      mockFs.unlinkSync.mockImplementation(() => {});
      mockExtensionRepository.delete.mockResolvedValue({ affected: 1 });

      await service.delete(extensionId);

      expect(mockExtensionRepository.findOne).toHaveBeenCalledWith({
        where: { id: extensionId },
      });
      expect(mockFs.existsSync).toHaveBeenCalledWith(extension.documentUrl);
      expect(mockFs.unlinkSync).toHaveBeenCalledWith(extension.documentUrl);
      expect(mockExtensionRepository.delete).toHaveBeenCalledWith(extensionId);
    });

    it('debería manejar errores al eliminar la extensión', async () => {
      const extensionId = 1;
      const extension = {
        id: extensionId,
        documentUrl: 'uploads/documents/document-12345.pdf',
      };

      mockExtensionRepository.findOne.mockResolvedValue(extension);
      mockFs.existsSync.mockReturnValue(true);
      mockFs.unlinkSync.mockImplementation(() => {});
      mockExtensionRepository.delete.mockRejectedValue(new Error('DB error'));

      await expect(service.delete(extensionId)).rejects.toThrow(Error);
    });
  });

  describe('update', () => {
    it('debería actualizar la extensión sin cambiar el archivo si no se proporciona uno nuevo', async () => {
      const extensionId = 1;
      const updateExtensionDto: CreateExtensionDto = {
        expirationDate: new Date(),
        student: '12345',
        status: ExtensionStatus.ACTIVE,
        documentUrl: '',
      };

      const existingExtension = {
        id: extensionId,
        documentUrl: 'uploads/documents/old-document.pdf',
        student: {},
      } as Extension;

      const student = { id: 1, school_id: '12345' } as unknown as Student;
      const updatedExtension = {
        ...existingExtension,
        expirationDate: updateExtensionDto.expirationDate,
        status: updateExtensionDto.status,
        student,
      };

      mockExtensionRepository.findOne.mockResolvedValue(existingExtension);
      mockStudentRepository.findOne.mockResolvedValue(student);
      mockExtensionRepository.save.mockResolvedValue(updatedExtension);

      const result = await service.update(extensionId, updateExtensionDto);

      expect(result).toEqual(updatedExtension);
      expect(mockFs.unlinkSync).not.toHaveBeenCalled();
      expect(mockExtensionRepository.save).toHaveBeenCalledWith(
        updatedExtension,
      );
    });

    it('debería lanzar NotFoundException si la extensión no existe', async () => {
      const extensionId = 1;
      const updateExtensionDto: CreateExtensionDto = {
        expirationDate: new Date(),
        student: '12345',
        status: ExtensionStatus.ACTIVE,
        documentUrl: '',
      };

      mockExtensionRepository.findOne.mockResolvedValue(null);

      await expect(
        service.update(extensionId, updateExtensionDto),
      ).rejects.toThrow(NotFoundException);
    });

    it('debería lanzar NotFoundException si el estudiante no existe', async () => {
      const extensionId = 1;
      const updateExtensionDto: CreateExtensionDto = {
        expirationDate: new Date(),
        student: '12345',
        status: ExtensionStatus.ACTIVE,
        documentUrl: '',
      };

      const existingExtension = {
        id: extensionId,
        documentUrl: 'uploads/documents/old-document.pdf',
        student: {},
      } as Extension;

      mockExtensionRepository.findOne.mockResolvedValue(existingExtension);
      mockStudentRepository.findOne.mockResolvedValue(null);

      await expect(
        service.update(extensionId, updateExtensionDto),
      ).rejects.toThrow(NotFoundException);
    });

    it('debería manejar errores al actualizar la extensión y eliminar el nuevo archivo si falla', async () => {
      const extensionId = 1;
      const updateExtensionDto: CreateExtensionDto = {
        expirationDate: new Date(),
        student: '12345',
        status: ExtensionStatus.ACTIVE,
        documentUrl: '',
      };
      const mockFile = {
        path: 'uploads/documents/new-document.pdf',
      } as Express.Multer.File;

      const existingExtension = {
        id: extensionId,
        documentUrl: 'uploads/documents/old-document.pdf',
        student: {},
      } as Extension;

      const student = { id: 1, school_id: '12345' } as unknown as Student;

      mockExtensionRepository.findOne.mockResolvedValue(existingExtension);
      mockStudentRepository.findOne.mockResolvedValue(student);
      mockFs.unlinkSync.mockImplementation(() => {});
      mockExtensionRepository.save.mockRejectedValue(new Error('DB error'));

      await expect(
        service.update(extensionId, updateExtensionDto, mockFile),
      ).rejects.toThrow(InternalServerErrorException);

      expect(mockFs.unlinkSync).toHaveBeenCalledWith(mockFile.path);
    });
  });
});
