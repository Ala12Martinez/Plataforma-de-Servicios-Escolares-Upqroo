import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from '../students/entities/student.entity';
import { Repository } from 'typeorm';
import { Extension } from './entities/extensions.entity';
import { CreateExtensionDto } from './dto';
import * as fs from 'fs';
import { ExtensionStatus } from '../common/enum/status.enum';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class ExtensionsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
    @InjectRepository(Extension)
    private readonly extensionRepository: Repository<Extension>,
  ) {}

  @Cron(CronExpression.EVERY_2_HOURS)
  async checkExtensionsStatus() {
    const now = new Date();

    try {
      const extensions = await this.extensionRepository.find();

      for (const extension of extensions) {
        if (
          extension.expirationDate < now &&
          extension.status !== ExtensionStatus.EXPIRED
        ) {
          extension.status = ExtensionStatus.EXPIRED;
          await this.extensionRepository.save(extension);
          console.log(
            `La extensión con ID ${extension.id} ha sido marcada como EXPIRADA.`,
          );
        }
      }
    } catch (error) {
      console.error('Error al verificar el estado de las extensiones:', error);
    }
  }

  async create(
    createExtensionDto: CreateExtensionDto,
    documentUrl: Express.Multer.File,
  ) {
    const studentId = createExtensionDto.student;
    const student = await this.studentRepository.findOne({
      where: { school_id: studentId },
    });

    if (!student) throw new NotFoundException('Estudiante no encontrado');

    const documentPath = documentUrl.path;

    try {
      const newExtension = await this.extensionRepository.save({
        expirationDate: createExtensionDto.expirationDate,
        documentUrl: documentPath,
        status: ExtensionStatus.ACTIVE,
        student,
      });
      return newExtension;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      fs.unlinkSync(documentPath);
      throw new InternalServerErrorException('Error al guardar el documento');
    }
  }

  async findAll(): Promise<Extension[]> {
    try {
      const extensions = await this.extensionRepository.find({
        relations: ['student'],
      });
      if (extensions.length === 0) throw new Error();
      return extensions;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      throw new NotFoundException('Error al obtener prorrogas');
    }
  }

  async findOne(id: number): Promise<Extension> {
    try {
      const extensions = await this.extensionRepository.findOne({
        where: { id: id },
        relations: ['student'],
      });
      if (!extensions) throw new Error();
      return extensions;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      throw new NotFoundException(`Prorroga con ID ${id} no encontrado`);
    }
  }

  async delete(id: number) {
    let extension;

    try {
      extension = await this.extensionRepository.findOne({ where: { id } });

      if (!extension) {
        throw new NotFoundException(`Extensión con ID ${id} no encontrada`);
      }

      const filePath = extension.documentUrl;

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

      await this.extensionRepository.delete(id);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      if (extension) throw new Error();
      throw new InternalServerErrorException('Error al eliminar la extensión');
    }
  }

  async update(
    id: number,
    updateExtensionDto: CreateExtensionDto,
    documentUrl?: Express.Multer.File,
  ) {
    const extension = await this.extensionRepository.findOne({ where: { id } });
    if (!extension) {
      throw new NotFoundException('Extensión no encontrada');
    }

    const student = await this.studentRepository.findOne({
      where: { school_id: updateExtensionDto.student },
    });
    if (!student) {
      throw new NotFoundException('Estudiante no encontrado');
    }

    const newDocumentPath = documentUrl
      ? documentUrl.path
      : extension.documentUrl;

    try {
      if (documentUrl && extension.documentUrl) {
        fs.unlinkSync(extension.documentUrl);
      }

      extension.expirationDate = updateExtensionDto.expirationDate;
      extension.documentUrl = newDocumentPath;
      extension.status = updateExtensionDto.status;
      extension.student = student;

      return await this.extensionRepository.save(extension);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      if (documentUrl) {
        fs.unlinkSync(newDocumentPath);
      }
      throw new InternalServerErrorException(
        'Error al actualizar la extensión',
      );
    }
  }
}
