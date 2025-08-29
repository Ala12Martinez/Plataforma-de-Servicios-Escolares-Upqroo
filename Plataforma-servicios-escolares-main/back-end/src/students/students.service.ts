import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { Repository } from 'typeorm';
import { Document } from '../documents/entities/document.entity';
import * as ExcelJS from 'exceljs';
import * as fs from 'fs';
import { promisify } from 'util';
import { Extension } from '../extensions/entities/extensions.entity';
import { CreateStudentDto, UpdateStudentDto, FilterPaginationDto } from './dto';
import { DocumentService } from '../documents/documents.service';
import { ExtensionsService } from '../extensions/extensions.service';
import { DocumentStatus } from '../common/enum/status.enum';

const unlinkAsync = promisify(fs.unlink);

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentsRepository: Repository<Student>,
    @InjectRepository(Document)
    private readonly documentsRepository: Repository<Document>,
    @InjectRepository(Extension)
    private readonly extensionsRepository: Repository<Extension>,
    private readonly documentsService: DocumentService,
    private readonly extensionsService: ExtensionsService,
  ) {}

  async create(createStudentDto: CreateStudentDto): Promise<Student> {
    const { documento, ...studentData } = createStudentDto;

    const student = this.studentsRepository.create(studentData);

    if (documento) {
      const newDocument = this.documentsRepository.create(documento);
      const savedDocument = await this.documentsRepository.save(newDocument);
      student.documento = savedDocument;
    }

    return await this.studentsRepository.save(student);
  }

  async updateStatus(term: string, status: boolean): Promise<Student> {
    const student = await this.studentsRepository.findOne({
      where: { school_id: term },
    });

    if (!student) {
      throw new NotFoundException('Estudiante no encontrado');
    }

    student.status = status;
    return await this.studentsRepository.save(student);
  }

  async updateImms(term: string, imms: boolean): Promise<Student> {
    const student = await this.studentsRepository.findOne({
      where: { school_id: term },
    });

    if (!student) {
      throw new NotFoundException('Estudiante no encontrado');
    }

    student.imms = imms;
    return await this.studentsRepository.save(student);
  }

  async loadExcel(filePath: string): Promise<void> {
    try {
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(filePath);

      const worksheet = workbook.getWorksheet(1);
      const students: Student[] = [];

      worksheet.eachRow({ includeEmpty: true }, (row, rowNumber) => {
        if (rowNumber > 1) {
          const student = new Student();
          student.school_id = row.getCell(1).value as string;
          student.Flastname = row.getCell(2).value as string;
          student.Slastname = row.getCell(3).value as string;
          student.name = row.getCell(4).value as string;
          student.career = row.getCell(5).value as string;
          student.gender = row.getCell(6).value as string;
          student.startPeriod = row.getCell(7).value as number;
          student.correo = row.getCell(8).value as string;
          student.status = row.getCell(9).value as boolean;
          student.documento = null;
          student.extension = null;
          student.imms = null;

          students.push(student);
        }
      });

      for (const student of students) {
        try {
          await this.studentsRepository.save(student);
        } catch (error) {
          if (error.code === 'ER_DUP_ENTRY' || error.errno === 1062) {
            console.warn(
              `El estudiante con ID ${student.school_id} ya existe y será ignorado.`,
            );
          } else {
            console.error('Error al guardar estudiante:', error);
          }
        }
      }

      await unlinkAsync(filePath);
    } catch (error) {
      console.error('Error al procesar el archivo:', error);
    }
  }

  async findAll(filterPaginationDto: FilterPaginationDto) {
    try {
      const {
        limit = 12,
        page = 1,
        career,
        search,
        documentStatus,
        extensionStatus,
      } = filterPaginationDto;
      const offset = (page - 1) * limit;

      // Construir la consulta base usando QueryBuilder
      const queryBuilder = this.studentsRepository
        .createQueryBuilder('student')
        .leftJoinAndSelect('student.documento', 'documento')
        .leftJoinAndSelect('student.extension', 'extension')
        .take(limit)
        .skip(offset);

      // Filtrar por carrera si está presente
      if (career) {
        queryBuilder.andWhere('student.career = :career', { career });
      }

      // Agregar condición de búsqueda si `search` está presente
      if (search) {
        queryBuilder.andWhere(
          `(student.name LIKE :search OR student.Flastname LIKE :search OR student.Slastname LIKE :search OR student.school_id LIKE :search OR student.career LIKE :search)`,
          { search: `%${search}%` },
        );
      }

      // Filtrar por estado de documento
      if (documentStatus) {
        if (documentStatus === 'NULL') {
          queryBuilder.andWhere('documento.id IS NULL');
        } else if (documentStatus === 'PENDING') {
          queryBuilder.andWhere(
            '(documento.status = :documentStatus OR documento.id IS NULL)',
            { documentStatus: DocumentStatus.PENDING },
          );
        } else {
          queryBuilder.andWhere('documento.status = :documentStatus', {
            documentStatus,
          });
        }
      }

      // Filtrar por estado de extensión
      if (extensionStatus) {
        if (extensionStatus === null) {
          queryBuilder.andWhere('extension.id IS NULL');
        } else {
          queryBuilder.andWhere('extension.status = :extensionStatus', {
            extensionStatus,
          });
        }
      }

      // Ejecutar la consulta y contar el total de resultados
      const [students, total] = await queryBuilder.getManyAndCount();

      // Revisar si se encontraron estudiantes
      if (total === 0) {
        throw new NotFoundException('No se encontraron estudiantes');
      }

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
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  async findOne(term: string) {
    let student: Student;

    student = await this.studentsRepository.findOne({
      where: { school_id: term },
      relations: ['documento', 'extension'],
    });

    if (!student) {
      student = await this.studentsRepository
        .createQueryBuilder('student')
        .leftJoinAndSelect('student.documento', 'documento')
        .leftJoinAndSelect('student.extension', 'extension')
        .where(
          `CONCAT(student.name, ' ', student.Flastname, ' ', student.Slastname) LIKE :term`,
          { term: `%${term}%` },
        )
        .getOne();
    }

    if (student) {
      return student;
    }

    throw new NotFoundException('Estudiante no encontrado');
  }

  async update(term: string, updateStudentDto: UpdateStudentDto) {
    try {
      const student = await this.studentsRepository.findOne({
        where: { school_id: term },
        relations: ['documento', 'extension'],
      });

      if (!student) {
        throw new NotFoundException('Estudiante no encontrado');
      }

      Object.assign(student, updateStudentDto);

      await this.studentsRepository.save(student);

      return student;
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  async delete(term: string) {
    try {
      const student = await this.studentsRepository.findOne({
        where: { school_id: term },
        relations: ['documento', 'extension'],
      });

      if (!student) {
        throw new NotFoundException('Estudiante no encontrado');
      }

      // Elimina los documentos asociados usando el ID de documento
      if (student.documento && student.documento.id) {
        await this.documentsService.delete(student.documento.id);
      }

      // Elimina la extensión asociada usando el ID de extensión
      if (student.extension && student.extension.id) {
        await this.extensionsService.delete(student.extension.id);
      }

      // Elimina el registro del estudiante
      await this.studentsRepository.delete(student.school_id);

      return { message: 'Estudiante eliminado correctamente' };
    } catch (error) {
      throw new NotFoundException(`Error al eliminar: ${error.message}`);
    }
  }
}
