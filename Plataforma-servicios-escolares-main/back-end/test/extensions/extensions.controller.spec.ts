/* eslint-disable @typescript-eslint/no-unused-vars */
import { Test, TestingModule } from '@nestjs/testing';
import { AuthGuard } from '../../src/users/guards/auth.guard';
import { RolesGuard } from '../../src/users/guards/roles.guard';
import { Reflector } from '@nestjs/core';
import { ExecutionContext } from '@nestjs/common';
import { CreateExtensionDto } from '../../src/extensions/dto';
import { ExtensionsService } from '../../src/extensions/extensions.service';
import { ExtensionsController } from '../../src/extensions/extensions.controller';

describe('ExtensionsController', () => {
  let controller: ExtensionsController;
  let service: ExtensionsService;

  // Mock del ExtensionsService
  const mockExtensionsService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
  };

  // Mock de los guards
  const mockAuthGuard = {
    canActivate: jest.fn().mockReturnValue(true),
  };

  const mockRolesGuard = {
    canActivate: jest.fn().mockReturnValue(true),
  };

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [ExtensionsController],
      providers: [
        {
          provide: ExtensionsService,
          useValue: mockExtensionsService,
        },
        Reflector, // Necesario para los decoradores y guards
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue(mockAuthGuard)
      .overrideGuard(RolesGuard)
      .useValue(mockRolesGuard)
      .compile();

    controller = moduleRef.get<ExtensionsController>(ExtensionsController);
    service = moduleRef.get<ExtensionsService>(ExtensionsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('debería crear una extensión y retornarla', async () => {
      const createExtensionDto: CreateExtensionDto = {
        expirationDate: new Date(),
        documentUrl: '',
        student: '',
      };

      const mockFile = {
        originalname: 'document.pdf',
        filename: 'document-12345.pdf',
        path: 'uploads/documents/document-12345.pdf',
      } as Express.Multer.File;

      const createdExtension = {
        id: 1,
        ...createExtensionDto,
        documentUrl: mockFile.path,
      };

      mockExtensionsService.create.mockResolvedValue(createdExtension);

      const result = await controller.create(createExtensionDto, mockFile);

      expect(result).toEqual(createdExtension);
      expect(mockExtensionsService.create).toHaveBeenCalledWith(
        createExtensionDto,
        mockFile,
      );
    });
  });

  describe('findAll', () => {
    it('debería retornar todas las extensiones', async () => {
      const extensions = [
        { id: 1, name: 'Extension 1', description: 'Description 1' },
        { id: 2, name: 'Extension 2', description: 'Description 2' },
      ];

      mockExtensionsService.findAll.mockResolvedValue(extensions);

      const result = await controller.findAll();

      expect(result).toEqual(extensions);
      expect(mockExtensionsService.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('debería retornar una extensión por ID', async () => {
      const extensionId = 1;
      const extension = {
        id: extensionId,
        name: 'Extension 1',
        description: 'Description 1',
      };

      mockExtensionsService.findOne.mockResolvedValue(extension);

      const result = await controller.findOne(extensionId);

      expect(result).toEqual(extension);
      expect(mockExtensionsService.findOne).toHaveBeenCalledWith(extensionId);
    });
  });

  describe('delete', () => {
    it('debería eliminar una extensión', async () => {
      const extensionId = 1;

      mockExtensionsService.delete.mockResolvedValue(undefined);

      await controller.delete(extensionId);

      expect(mockExtensionsService.delete).toHaveBeenCalledWith(extensionId);
    });
  });
});
