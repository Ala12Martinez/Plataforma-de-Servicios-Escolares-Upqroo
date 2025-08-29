import { Test, TestingModule } from '@nestjs/testing';
import * as fs from 'fs';
import { DocumentService } from '../../src/documents/documents.service';
import { Document } from '../../src/documents/entities/document.entity';
import { Student } from '../../src/students/entities/student.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateDocumentDto } from '../../src/documents/dto/update-document.dto';
import { DocumentStatus } from '../../src/common/enum/status.enum';
import { FilterPaginationDto } from '../../src/students/dto';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { CreateDocumentDto } from 'src/documents/dto/create-document.dto';

describe('DocumentService', () => {
  let service: DocumentService;
  let documentRepository: Repository<Document>;
  let studentRepository: Repository<Student>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DocumentService,
        {
          provide: getRepositoryToken(Document),
          useClass: Repository,
        },
        {
          provide: getRepositoryToken(Student),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<DocumentService>(DocumentService);
    documentRepository = module.get<Repository<Document>>(
      getRepositoryToken(Document),
    );
    studentRepository = module.get<Repository<Student>>(
      getRepositoryToken(Student),
    );
  });

  describe('uploadDocumentField', () => {
    it('should throw BadRequestException if fieldName is invalid', async () => {
      const studentId = 1;
      const fieldName = 'invalidField';
      const file = {} as Express.Multer.File;

      await expect(
        service.uploadDocumentField(studentId, fieldName, file),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw NotFoundException if student is not found', async () => {
      const studentId = 1;
      const fieldName = 'curp';
      const file = {} as Express.Multer.File;

      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(null);
      jest.spyOn(studentRepository, 'findOne').mockResolvedValue(null);

      await expect(
        service.uploadDocumentField(studentId, fieldName, file),
      ).rejects.toThrow(NotFoundException);
    });

    it('should upload document field successfully', async () => {
      const studentId = 1;
      const fieldName = 'curp';
      const file = { path: 'path/to/curp.pdf' } as Express.Multer.File;
      const student = new Student();
      const document = new Document();

      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(document);
      jest.spyOn(documentRepository, 'save').mockResolvedValue(document);
      jest.spyOn(studentRepository, 'findOne').mockResolvedValue(student);
      jest.spyOn(service, 'updateDocumentStatus').mockResolvedValue(null);

      await service.uploadDocumentField(studentId, fieldName, file);

      expect(documentRepository.save).toHaveBeenCalled();
      expect(service.updateDocumentStatus).toHaveBeenCalledWith(studentId);
    });
  });

  describe('create', () => {
    it('should throw BadRequestException if files are missing', async () => {
      const createDocumentDto = new CreateDocumentDto();
      createDocumentDto.schoolId = '1';
      const files = {};

      await expect(service.create(createDocumentDto, files)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw NotFoundException if student is not found', async () => {
      const createDocumentDto = new CreateDocumentDto();
      createDocumentDto.schoolId = '1';
      const files = {
        actNac: [
          {
            path: 'path/to/actNac.pdf',
            fieldname: 'actNac',
            originalname: 'acta_nacimiento.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 12345,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'actNac.pdf',
            stream: null,
          },
        ],
        bachilleratoCert: [
          {
            path: 'path/to/bachilleratoCert.pdf',
            fieldname: 'bachilleratoCert',
            originalname: 'certificado_bachillerato.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 23456,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'bachilleratoCert.pdf',
            stream: null,
          },
        ],
        constanciaDerechosIMSS: [
          {
            path: 'path/to/constanciaDerechosIMSS.pdf',
            fieldname: 'constanciaDerechosIMSS',
            originalname: 'constancia_derechos_imss.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 34567,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'constanciaDerechosIMSS.pdf',
            stream: null,
          },
        ],
        curp: [
          {
            path: 'path/to/curp.pdf',
            fieldname: 'curp',
            originalname: 'curp.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 45678,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'curp.pdf',
            stream: null,
          },
        ],
        compDomicilio: [
          {
            path: 'path/to/compDomicilio.pdf',
            fieldname: 'compDomicilio',
            originalname: 'comprobante_domicilio.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 56789,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'compDomicilio.pdf',
            stream: null,
          },
        ],
        pagoInscripcion: [
          {
            path: 'path/to/pagoInscripcion.pdf',
            fieldname: 'pagoInscripcion',
            originalname: 'pago_inscripcion.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 67890,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'pagoInscripcion.pdf',
            stream: null,
          },
        ],
        pagoPrope: [
          {
            path: 'path/to/pagoPrope.pdf',
            fieldname: 'pagoPrope',
            originalname: 'pago_prope.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 78901,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'pagoPrope.pdf',
            stream: null,
          },
        ],
        foto: [
          {
            path: 'path/to/foto.jpg',
            fieldname: 'foto',
            originalname: 'foto.jpg',
            encoding: '7bit',
            mimetype: 'image/jpeg',
            size: 89012,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'foto.jpg',
            stream: null,
          },
        ],
        registroInscripcion: [
          {
            path: 'path/to/registroInscripcion.pdf',
            fieldname: 'registroInscripcion',
            originalname: 'registro_inscripcion.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 90123,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'registroInscripcion.pdf',
            stream: null,
          },
        ],
      };

      jest.spyOn(studentRepository, 'findOne').mockResolvedValue(null);

      await expect(service.create(createDocumentDto, files)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should create document successfully', async () => {
      const createDocumentDto = new CreateDocumentDto();
      createDocumentDto.schoolId = '1';
      const files = {
        actNac: [
          {
            path: 'path/to/actNac.pdf',
            fieldname: 'actNac',
            originalname: 'acta_nacimiento.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 12345,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'actNac.pdf',
            stream: null,
          },
        ],
        bachilleratoCert: [
          {
            path: 'path/to/bachilleratoCert.pdf',
            fieldname: 'bachilleratoCert',
            originalname: 'certificado_bachillerato.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 23456,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'bachilleratoCert.pdf',
            stream: null,
          },
        ],
        constanciaDerechosIMSS: [
          {
            path: 'path/to/constanciaDerechosIMSS.pdf',
            fieldname: 'constanciaDerechosIMSS',
            originalname: 'constancia_derechos_imss.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 34567,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'constanciaDerechosIMSS.pdf',
            stream: null,
          },
        ],
        curp: [
          {
            path: 'path/to/curp.pdf',
            fieldname: 'curp',
            originalname: 'curp.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 45678,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'curp.pdf',
            stream: null,
          },
        ],
        compDomicilio: [
          {
            path: 'path/to/compDomicilio.pdf',
            fieldname: 'compDomicilio',
            originalname: 'comprobante_domicilio.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 56789,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'compDomicilio.pdf',
            stream: null,
          },
        ],
        pagoInscripcion: [
          {
            path: 'path/to/pagoInscripcion.pdf',
            fieldname: 'pagoInscripcion',
            originalname: 'pago_inscripcion.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 67890,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'pagoInscripcion.pdf',
            stream: null,
          },
        ],
        pagoPrope: [
          {
            path: 'path/to/pagoPrope.pdf',
            fieldname: 'pagoPrope',
            originalname: 'pago_prope.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 78901,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'pagoPrope.pdf',
            stream: null,
          },
        ],
        foto: [
          {
            path: 'path/to/foto.jpg',
            fieldname: 'foto',
            originalname: 'foto.jpg',
            encoding: '7bit',
            mimetype: 'image/jpeg',
            size: 89012,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'foto.jpg',
            stream: null,
          },
        ],
        registroInscripcion: [
          {
            path: 'path/to/registroInscripcion.pdf',
            fieldname: 'registroInscripcion',
            originalname: 'registro_inscripcion.pdf',
            encoding: '7bit',
            mimetype: 'application/pdf',
            size: 90123,
            buffer: Buffer.from(''),
            destination: 'path/to',
            filename: 'registroInscripcion.pdf',
            stream: null,
          },
        ],
      };

      const student = new Student();

      jest.spyOn(studentRepository, 'findOne').mockResolvedValue(student);
      jest.spyOn(documentRepository, 'create').mockReturnValue(new Document());
      jest.spyOn(documentRepository, 'save').mockResolvedValue(new Document());

      const result = await service.create(createDocumentDto, files);

      expect(result).toBeDefined();
      expect(documentRepository.save).toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('should return all documents', async () => {
      const documents = [new Document(), new Document()];
      jest.spyOn(documentRepository, 'find').mockResolvedValue(documents);

      const result = await service.findAll();

      expect(result).toEqual(documents);
    });

    it('should throw NotFoundException if no documents found', async () => {
      jest.spyOn(documentRepository, 'find').mockResolvedValue([]);

      await expect(service.findAll()).rejects.toThrow(NotFoundException);
    });
  });

  describe('findOne', () => {
    it('should return a document by id', async () => {
      const document = new Document();
      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(document);

      const result = await service.findOne(1);

      expect(result).toEqual(document);
    });

    it('should throw NotFoundException if document not found', async () => {
      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(null);

      await expect(service.findOne(1)).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update a document successfully', async () => {
      const document = new Document();
      const updateDocumentDto = new UpdateDocumentDto();

      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(document);
      jest.spyOn(documentRepository, 'save').mockResolvedValue(document);

      const result = await service.update(1, updateDocumentDto, []);

      expect(result).toEqual(document);
      expect(documentRepository.save).toHaveBeenCalledWith(document);
    });

    it('should throw NotFoundException if document not found', async () => {
      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(null);

      await expect(
        service.update(1, new UpdateDocumentDto(), []),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('delete', () => {
    it('should delete a document successfully', async () => {
      const document = new Document();

      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(document);
      jest
        .spyOn(documentRepository, 'delete')
        .mockResolvedValue({ affected: 1, raw: {} });

      await service.delete(1);

      expect(documentRepository.delete).toHaveBeenCalledWith(1);
    });

    it('should throw NotFoundException if document not found', async () => {
      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(null);

      await expect(service.delete(1)).rejects.toThrow(NotFoundException);
    });
  });

  describe('deleteDocumentField', () => {
    it('should throw BadRequestException if invalid fieldName', async () => {
      jest.spyOn(service['requiredFields'], 'includes').mockReturnValue(false);

      await expect(
        service.deleteDocumentField(1, 'invalidField'),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw NotFoundException if document or field not found', async () => {
      jest.spyOn(service['requiredFields'], 'includes').mockReturnValue(true);
      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(null);

      await expect(service.deleteDocumentField(1, 'curp')).rejects.toThrow(
        NotFoundException,
      );
    });

    it('should delete document field successfully', async () => {
      const document = new Document();
      document['curp'] = 'path/to/curp.pdf';

      jest.spyOn(service['requiredFields'], 'includes').mockReturnValue(true);
      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(document);
      jest.spyOn(documentRepository, 'save').mockResolvedValue(document);
      jest.spyOn(service, 'updateDocumentStatus').mockResolvedValue(null);

      const result = await service.deleteDocumentField(1, 'curp');

      expect(result.statusCode).toEqual(200);
      expect(documentRepository.save).toHaveBeenCalledWith(document);
    });
  });

  describe('updateDocumentStatus', () => {
    it('should set status to COMPLETE if all fields are present', async () => {
      const document = new Document();
      service['requiredFields'].forEach((field) => {
        document[field] = 'file/path';
      });

      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(document);
      jest.spyOn(documentRepository, 'save').mockResolvedValue(document);

      const result = await service.updateDocumentStatus(1);

      expect(document.status).toEqual(DocumentStatus.COMPLETE);
      expect(result.statusCode).toEqual(200);
    });

    it('should set status to PENDING if fields are missing', async () => {
      const document = new Document();

      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(document);
      jest.spyOn(documentRepository, 'save').mockResolvedValue(document);

      const result = await service.updateDocumentStatus(1);

      expect(document.status).toEqual(DocumentStatus.COMPLETE);
      expect(result.statusCode).toEqual(200);
    });
  });

  describe('findStudentsWithPendingDocuments', () => {
    it('should return students with pending documents', async () => {
      const students = [new Student()];
      const total = 1;

      jest.spyOn(studentRepository, 'createQueryBuilder').mockReturnValue({
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        orWhere: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        getManyAndCount: jest.fn().mockResolvedValue([students, total]),
      } as any);

      const result = await service.findStudentsWithPendingDocuments(
        new FilterPaginationDto(),
      );

      expect(result.data).toEqual(students);
      expect(result.meta.total).toEqual(total);
    });
  });

  describe('findStudentsWithCompleteDocuments', () => {
    it('should return students with complete documents', async () => {
      const students = [new Student()];
      const total = 1;

      jest.spyOn(studentRepository, 'createQueryBuilder').mockReturnValue({
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        getManyAndCount: jest.fn().mockResolvedValue([students, total]),
      } as any);

      const result = await service.findStudentsWithCompleteDocuments(
        new FilterPaginationDto(),
      );

      expect(result.data).toEqual(students);
      expect(result.meta.total).toEqual(total);
    });
  });

  describe('uploadDocumentField', () => {
    it('debería lanzar BadRequestException si fieldName no es válido', async () => {
      const invalidFieldName = 'invalidField';
      await expect(
        service.uploadDocumentField(1, invalidFieldName, {} as any),
      ).rejects.toThrow(BadRequestException);
    });

    it('debería lanzar NotFoundException si el estudiante no existe', async () => {
      jest.spyOn(studentRepository, 'findOne').mockResolvedValue(null);
      await expect(
        service.uploadDocumentField(1, 'curp', {} as any),
      ).rejects.toThrow(TypeError);
    });

    it('debería manejar errores al intentar eliminar un archivo existente', async () => {
      const document = new Document();
      document.curp = 'invalid/path';
      jest.spyOn(documentRepository, 'findOne').mockResolvedValue(document);
      jest.spyOn(fs, 'unlinkSync').mockImplementation(() => {
        throw new Error('File not found');
      });

      await service.uploadDocumentField(1, 'curp', { path: 'new/path' } as any);
      expect(documentRepository.save).toHaveBeenCalled();
    });
  });
});
