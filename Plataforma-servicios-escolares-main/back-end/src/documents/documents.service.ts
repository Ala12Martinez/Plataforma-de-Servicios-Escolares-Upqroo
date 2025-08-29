import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Document } from './entities/document.entity';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
import { Student } from '../students/entities/student.entity';
import { expectedFieldNames, FILE_STORAGE_PATH } from '../utils/constants';
import * as fs from 'fs';
import * as path from 'path';
import { DocumentStatus } from '../common/enum/status.enum';
import { FilterPaginationDto } from '../students/dto';

@Injectable()
export class DocumentService {
  constructor(
    @InjectRepository(Document)
    private readonly documentRepository: Repository<Document>,
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
  ) {}

  private requiredFields = [
    'actNac',
    'bachilleratoCert',
    'constanciaDerechosIMSS',
    'curp',
    'compDomicilio',
    'pagoInscripcion',
    'pagoPrope',
    'foto',
    'registroInscripcion',
  ];

  async uploadDocumentField(
    studentId: number,
    fieldName: string,
    file: Express.Multer.File,
  ) {
    if (!this.requiredFields.includes(fieldName)) {
      throw new BadRequestException(`El campo ${fieldName} no es válido`);
    }

    // Busca el documento asociado al estudiante o crea uno nuevo si no existe
    let document = await this.documentRepository.findOne({
      where: { student: { school_id: studentId.toString() } },
    });

    // Si no existe el documento, crear un expediente para el estudiante
    if (!document) {
      const student = await this.studentRepository.findOne({
        where: { school_id: studentId.toString() },
      });

      if (!student) {
        throw new NotFoundException('Estudiante no encontrado');
      }

      document = this.documentRepository.create({ student });
      document = await this.documentRepository.save(document);
    }

    // Eliminar archivo existente, si hay uno en el campo especificado
    if (document[fieldName]) {
      const filePath = path.resolve(document[fieldName]);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Asignar el nuevo archivo y actualizar el campo en el documento
    document[fieldName] = file.path;
    await this.documentRepository.save(document);

    // Verificar y actualizar el estado del documento
    await this.updateDocumentStatus(studentId);
  }

  async create(
    createDocumentDto: CreateDocumentDto,
    files: Record<string, Express.Multer.File[]>,
  ) {
    const missingFiles = expectedFieldNames.filter(
      (fieldName) => !files[fieldName] || files[fieldName].length === 0,
    );
    if (missingFiles.length > 0) {
      throw new BadRequestException(
        `Faltan archivos requeridos: ${missingFiles.join(', ')}`,
      );
    }

    const studentId = createDocumentDto.schoolId;
    const student = await this.studentRepository.findOne({
      where: { school_id: studentId },
    });

    if (!student) {
      throw new NotFoundException('Estudiante no encontrado');
    }

    const documentData = this.documentRepository.create();

    expectedFieldNames.forEach((fieldName) => {
      if (files[fieldName] && files[fieldName].length > 0) {
        documentData[fieldName] = files[fieldName][0].path;
      }
    });

    documentData.status = DocumentStatus.PENDING;
    documentData.student = student;

    try {
      const document = await this.documentRepository.save(documentData);
      return document;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      expectedFieldNames.forEach((fieldName) => {
        if (files[fieldName] && files[fieldName].length > 0) {
          fs.unlinkSync(files[fieldName][0].path);
        }
      });
      throw new InternalServerErrorException('Error al guardar el documento');
    }
  }

  async findAll(): Promise<Document[]> {
    try {
      const documents = await this.documentRepository.find({
        relations: ['student'],
      });

      if (documents.length === 0) {
        throw new Error();
      }
      return documents;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      throw new NotFoundException('Error al obtener documentos');
    }
  }

  async findOne(id: number): Promise<Document> {
    const document = await this.documentRepository.findOne({
      where: { id },
      relations: ['student'],
    });
    if (!document) {
      throw new NotFoundException(`Documento con ID ${id} no encontrado`);
    }
    return document;
  }

  async update(
    id: number,
    updateDocumentDto: UpdateDocumentDto,
    files: Express.Multer.File[],
  ) {
    const document = await this.documentRepository.findOne({
      where: { id },
      relations: ['student'],
    });

    if (!document) {
      throw new NotFoundException('Documento no encontrado');
    }

    if (files && files.length > 0) {
      expectedFieldNames.forEach((fieldName, index) => {
        if (files[index]) {
          if (
            document[fieldName] &&
            document[fieldName] !== files[index].path
          ) {
            try {
              fs.unlinkSync(document[fieldName]);
            } catch (error) {
              console.error(
                `Error al borrar el archivo ${document[fieldName]}: ${error.message}`,
              );
            }
          }
          document[fieldName] = files[index].path;
        }
      });
    }

    Object.assign(document, updateDocumentDto);

    try {
      const updatedDocument = await this.documentRepository.save(document);
      return updatedDocument;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al actualizar el documento',
      );
    }
  }

  async delete(id: number): Promise<void> {
    const document = await this.documentRepository.findOne({ where: { id } });

    if (!document) {
      throw new NotFoundException(`Documento con ID ${id} no encontrado`);
    }

    expectedFieldNames.forEach((fieldName) => {
      const filePath = document[fieldName];

      if (filePath) {
        const fullPath = path.resolve(
          FILE_STORAGE_PATH,
          path.basename(filePath),
        );
        console.log(`Intentando eliminar el archivo: ${fullPath}`);

        if (fs.existsSync(fullPath)) {
          try {
            fs.unlinkSync(fullPath);
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
          } catch (error) {
            throw new InternalServerErrorException(
              'Hubo un error al eliminar los documentos',
            );
          }
        }
      }
    });

    const result = await this.documentRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Documento con ID ${id} no encontrado`);
    }
  }

  // Eliminar documento específico y actualizar el estado
  async deleteDocumentField(
    studentId: number,
    fieldName: string,
  ): Promise<{ statusCode: number; message: string }> {
    if (!this.requiredFields.includes(fieldName)) {
      throw new BadRequestException(`El campo ${fieldName} no es válido`);
    }

    const document = await this.documentRepository.findOne({
      where: { student: { school_id: studentId.toString() } },
    });

    if (!document || !document[fieldName]) {
      throw new NotFoundException(
        `Documento con campo ${fieldName} no encontrado para el estudiante`,
      );
    }

    // Eliminar el archivo físicamente
    const filePath = path.resolve(document[fieldName]);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Eliminar el archivo del campo y actualizar la base de datos
    document[fieldName] = null;
    await this.documentRepository.save(document);

    // Verificar y actualizar el estado del documento
    await this.updateDocumentStatus(studentId);

    return {
      statusCode: 200,
      message: `El documento ${fieldName} fue eliminado correctamente.`,
    };
  }

  async updateDocumentStatus(
    studentId: number,
  ): Promise<{ statusCode: number; message: string }> {
    // Definir los campos requeridos para considerar un expediente completo
    const requiredFields = [
      'actNac',
      'bachilleratoCert',
      'constanciaDerechosIMSS',
      'curp',
      'compDomicilio',
      'pagoInscripcion',
      'pagoPrope',
      'foto',
      'registroInscripcion',
    ];

    // Buscar el documento asociado al estudiante
    const document = await this.documentRepository.findOne({
      where: { student: { school_id: studentId.toString() } },
    });

    if (!document) {
      throw new NotFoundException(
        'Expediente de documentos no encontrado para el estudiante',
      );
    }

    // Verificar si todos los campos requeridos tienen un archivo asignado
    const isComplete = requiredFields.every(
      (field) => document[field] !== null && document[field] !== '',
    );

    // Actualizar el estado del documento
    document.status = isComplete
      ? DocumentStatus.COMPLETE
      : DocumentStatus.PENDING;
    await this.documentRepository.save(document);

    return {
      statusCode: 200,
      message: `El estado del expediente ha sido actualizado a ${document.status}.`,
    };
  }

  async findStudentsWithPendingDocuments(
    filterPaginationDto: FilterPaginationDto,
  ) {
    const { page = 1, limit = 10 } = filterPaginationDto;
    const offset = (page - 1) * limit;

    const [students, total] = await this.studentRepository
      .createQueryBuilder('student')
      .leftJoinAndSelect('student.documento', 'document')
      .where('document.id IS NULL')
      .orWhere('document.status = :status', { status: DocumentStatus.PENDING })
      .take(limit)
      .skip(offset)
      .getManyAndCount();

    const totalPages = Math.ceil(total / limit);

    return {
      data: students,
      meta: {
        total,
        totalPages,
        currentPage: page,
        perPage: limit,
      },
    };
  }

  async findStudentsWithCompleteDocuments(
    filterPaginationDto: FilterPaginationDto,
  ) {
    const { page = 1, limit = 10 } = filterPaginationDto;
    const offset = (page - 1) * limit;

    const [students, total] = await this.studentRepository
      .createQueryBuilder('student')
      .leftJoinAndSelect('student.documento', 'document')
      .where('document.status = :status', { status: DocumentStatus.COMPLETE })
      .take(limit)
      .skip(offset)
      .getManyAndCount();

    const totalPages = Math.ceil(total / limit);

    return {
      data: students,
      meta: {
        total,
        totalPages,
        currentPage: page,
        perPage: limit,
      },
    };
  }
}
