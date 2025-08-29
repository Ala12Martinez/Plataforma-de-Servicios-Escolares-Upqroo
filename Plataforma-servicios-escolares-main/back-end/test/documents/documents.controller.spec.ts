import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { AuthGuard } from '../../src/users/guards/auth.guard';
import { RolesGuard } from '../../src/users/guards/roles.guard';
import { CreateDocumentDto } from '../../src/documents/dto/create-document.dto';
import { DocumentService } from '../../src/documents/documents.service';
import { DocumentsController } from '../../src/documents/documents.controller';
import { DocumentStatus } from '../../src/common/enum/status.enum';

describe('DocumentsController', () => {
  let controller: DocumentsController;
  let documentService: DocumentService;

  const mockDocumentService = {
    create: jest.fn(),
    uploadDocumentField: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    delete: jest.fn(),
    deleteDocumentField: jest.fn(),
    updateDocumentStatus: jest.fn(),
  };

  class MockAuthGuard {
    canActivate() {
      return true;
    }
  }

  class MockRolesGuard {
    canActivate() {
      return true;
    }
  }

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DocumentsController],
      providers: [
        {
          provide: DocumentService,
          useValue: mockDocumentService,
        },
      ],
    })
      .overrideGuard(AuthGuard)
      .useClass(MockAuthGuard)
      .overrideGuard(RolesGuard)
      .useClass(MockRolesGuard)
      .compile();

    controller = module.get<DocumentsController>(DocumentsController);
    documentService = module.get<DocumentService>(DocumentService);

    jest.clearAllMocks();
  });

  describe('create', () => {
    it('debería llamar a documentService.create con los parámetros correctos', async () => {
      const createDocumentDto: CreateDocumentDto = {
        status: DocumentStatus.PENDING,
        schoolId: '',
      };
      const files = {
        actNac: [
          {
            fieldname: 'actNac',
            originalname: 'acta.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 1234,
            buffer: Buffer.from(''),
            stream: null,
            destination: '',
            filename: 'acta.pdf',
            path: '',
          },
        ],
      };

      mockDocumentService.create.mockResolvedValue('Documento creado');

      const result = await controller.create(createDocumentDto, files);

      expect(documentService.create).toHaveBeenCalledWith(
        createDocumentDto,
        files,
      );
      expect(result).toBe('Documento creado');
    });
  });

  describe('uploadActNac', () => {
    it('debería lanzar BadRequestException si no se proporciona un archivo', async () => {
      await expect(controller.uploadActNac(1, null)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('debería llamar a documentService.uploadDocumentField con los parámetros correctos', async () => {
      const file = { filename: 'acta.pdf' } as Express.Multer.File;
      mockDocumentService.uploadDocumentField.mockResolvedValue(
        'Archivo subido',
      );

      const result = await controller.uploadActNac(1, file);

      expect(documentService.uploadDocumentField).toHaveBeenCalledWith(
        1,
        'actNac',
        file,
      );
      expect(result).toBe('Archivo subido');
    });
  });

  const uploadMethods = [
    { methodName: 'uploadBachilleratoCert', fieldName: 'bachilleratoCert' },
    {
      methodName: 'uploadConstanciaDerechosIMSS',
      fieldName: 'constanciaDerechosIMSS',
    },
    { methodName: 'uploadCurp', fieldName: 'curp' },
    { methodName: 'uploadCompDomicilio', fieldName: 'compDomicilio' },
    { methodName: 'uploadPagoInscripcion', fieldName: 'pagoInscripcion' },
    { methodName: 'uploadPagoPrope', fieldName: 'pagoPrope' },
    { methodName: 'uploadFoto', fieldName: 'foto' },
    {
      methodName: 'uploadRegistroInscripcion',
      fieldName: 'registroInscripcion',
    },
  ];

  uploadMethods.forEach(({ methodName, fieldName }) => {
    describe(methodName, () => {
      it(`debería lanzar BadRequestException si no se proporciona un archivo`, async () => {
        await expect(controller[methodName](1, null)).rejects.toThrow(
          BadRequestException,
        );
      });

      it(`debería llamar a documentService.uploadDocumentField con los parámetros correctos`, async () => {
        const file = { filename: `${fieldName}.pdf` } as Express.Multer.File;
        mockDocumentService.uploadDocumentField.mockResolvedValue(
          'Archivo subido',
        );

        const result = await controller[methodName](1, file);

        expect(documentService.uploadDocumentField).toHaveBeenCalledWith(
          1,
          fieldName,
          file,
        );
        expect(result).toBe('Archivo subido');
      });
    });
  });

  describe('getAllDocuments', () => {
    it('debería llamar a documentService.findAll y retornar los documentos', async () => {
      const documents = [{ id: 1 }, { id: 2 }];
      mockDocumentService.findAll.mockResolvedValue(documents);

      const result = await controller.getAllDocuments();

      expect(documentService.findAll).toHaveBeenCalled();
      expect(result).toBe(documents);
    });
  });

  describe('getOne', () => {
    it('debería llamar a documentService.findOne con el id correcto', async () => {
      const document = { id: 1 };
      mockDocumentService.findOne.mockResolvedValue(document);

      const result = await controller.getOne(1);

      expect(documentService.findOne).toHaveBeenCalledWith(1);
      expect(result).toBe(document);
    });
  });

  describe('delete', () => {
    it('debería llamar a documentService.delete con el id correcto', async () => {
      mockDocumentService.delete.mockResolvedValue('Documento eliminado');

      const result = await controller.delete(1);

      expect(mockDocumentService.delete).toHaveBeenCalledWith(1);
      expect(result).toBe('Documento eliminado');
    });
  });

  const deleteMethods = [
    { methodName: 'deleteActNac', fieldName: 'actNac' },
    { methodName: 'deleteBachilleratoCert', fieldName: 'bachilleratoCert' },
    {
      methodName: 'deleteConstanciaDerechosIMSS',
      fieldName: 'constanciaDerechosIMSS',
    },
    { methodName: 'deleteCurp', fieldName: 'curp' },
    { methodName: 'deleteCompDomicilio', fieldName: 'compDomicilio' },
    { methodName: 'deletePagoInscripcion', fieldName: 'pagoInscripcion' },
    { methodName: 'deletePagoPrope', fieldName: 'pagoPrope' },
    { methodName: 'deleteFoto', fieldName: 'foto' },
    {
      methodName: 'deleteRegistroInscripcion',
      fieldName: 'registroInscripcion',
    },
  ];

  deleteMethods.forEach(({ methodName, fieldName }) => {
    describe(methodName, () => {
      it(`debería llamar a documentService.deleteDocumentField con los parámetros correctos`, async () => {
        mockDocumentService.deleteDocumentField.mockResolvedValue(
          'Campo eliminado',
        );

        const result = await controller;

        expect(mockDocumentService.deleteDocumentField).toHaveBeenCalledWith(
          1,
          fieldName,
        );
        expect(result).toBe('Campo eliminado');
      });
    });
  });

  describe('updateDocumentStatus', () => {
    it('debería llamar a documentService.updateDocumentStatus con el studentId correcto', async () => {
      mockDocumentService.updateDocumentStatus.mockResolvedValue(
        'Estado actualizado',
      );

      const result = await controller.updateDocumentStatus(1);

      expect(mockDocumentService.updateDocumentStatus).toHaveBeenCalledWith(1);
      expect(result).toBe('Estado actualizado');
    });
  });
});
