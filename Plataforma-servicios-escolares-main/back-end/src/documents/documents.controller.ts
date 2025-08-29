import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  UploadedFiles,
  Patch,
  UseGuards,
} from '@nestjs/common';
import {
  FileInterceptor,
  FileFieldsInterceptor,
} from '@nestjs/platform-express';
import { documentsMulterConfig } from '../common/multer/multer-config';
import { CreateDocumentDto } from './dto/create-document.dto';
import { DocumentService } from './documents.service';
import { documentMulterfileFields } from '../common/multer/multer-config';
import { AuthGuard } from '../users/guards/auth.guard';
import { RolesGuard } from '../users/guards/roles.guard';
import { Roles } from '../users/decorators/roles.decorator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Documentos')
@ApiBearerAuth('JWT-auth')
@Controller('documents')
@UseGuards(AuthGuard, RolesGuard)
export class DocumentsController {
  constructor(private readonly documentsService: DocumentService) {}

  @Post()
  @Roles('admin', 'user')
  @UseInterceptors(
    FileFieldsInterceptor(documentMulterfileFields, documentsMulterConfig),
  )
  async create(
    @Body() createDocumentDto: CreateDocumentDto,
    @UploadedFiles() files: Record<string, Express.Multer.File[]>,
  ) {
    return this.documentsService.create(createDocumentDto, files);
  }

  @Post(':studentId/upload/actNac')
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('file', documentsMulterConfig))
  async uploadActNac(
    @Param('studentId') studentId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No se proporcionó ningún archivo');
    }

    return this.documentsService.uploadDocumentField(studentId, 'actNac', file);
  }

  @Post(':studentId/upload/bachilleratoCert')
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('file', documentsMulterConfig))
  async uploadBachilleratoCert(
    @Param('studentId') studentId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No se proporcionó ningún archivo');
    }

    return this.documentsService.uploadDocumentField(
      studentId,
      'bachilleratoCert',
      file,
    );
  }

  @Post(':studentId/upload/constanciaDerechosIMSS')
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('file', documentsMulterConfig))
  async uploadConstanciaDerechosIMSS(
    @Param('studentId') studentId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No se proporcionó ningún archivo');
    }

    return this.documentsService.uploadDocumentField(
      studentId,
      'constanciaDerechosIMSS',
      file,
    );
  }

  @Post(':studentId/upload/curp')
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('file', documentsMulterConfig))
  async uploadCurp(
    @Param('studentId') studentId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No se proporcionó ningún archivo');
    }

    return this.documentsService.uploadDocumentField(studentId, 'curp', file);
  }

  @Post(':studentId/upload/compDomicilio')
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('file', documentsMulterConfig))
  async uploadCompDomicilio(
    @Param('studentId') studentId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No se proporcionó ningún archivo');
    }

    return this.documentsService.uploadDocumentField(
      studentId,
      'compDomicilio',
      file,
    );
  }

  @Post(':studentId/upload/pagoInscripcion')
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('file', documentsMulterConfig))
  async uploadPagoInscripcion(
    @Param('studentId') studentId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No se proporcionó ningún archivo');
    }

    return this.documentsService.uploadDocumentField(
      studentId,
      'pagoInscripcion',
      file,
    );
  }

  @Post(':studentId/upload/pagoPrope')
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('file', documentsMulterConfig))
  async uploadPagoPrope(
    @Param('studentId') studentId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No se proporcionó ningún archivo');
    }

    return this.documentsService.uploadDocumentField(
      studentId,
      'pagoPrope',
      file,
    );
  }

  @Post(':studentId/upload/foto')
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('file', documentsMulterConfig))
  async uploadFoto(
    @Param('studentId') studentId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No se proporcionó ningún archivo');
    }

    return this.documentsService.uploadDocumentField(studentId, 'foto', file);
  }

  @Post(':studentId/upload/registroInscripcion')
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('file', documentsMulterConfig))
  async uploadRegistroInscripcion(
    @Param('studentId') studentId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No se proporcionó ningún archivo');
    }

    return this.documentsService.uploadDocumentField(
      studentId,
      'registroInscripcion',
      file,
    );
  }

  @Get()
  @Roles('admin', 'user')
  async getAllDocuments() {
    return this.documentsService.findAll();
  }

  @Get(':id')
  @Roles('admin', 'user')
  async getOne(@Param('id') id: number) {
    return this.documentsService.findOne(+id);
  }

  @Delete(':id')
  @Roles('admin', 'user')
  delete(@Param('id') id: number) {
    return this.documentsService.delete(id);
  }

  @Delete(':studentId/delete/actNac')
  @Roles('admin', 'user')
  async deleteActNac(@Param('studentId') studentId: number) {
    return this.documentsService.deleteDocumentField(studentId, 'actNac');
  }

  @Delete(':studentId/delete/bachilleratoCert')
  @Roles('admin', 'user')
  async deleteBachilleratoCert(@Param('studentId') studentId: number) {
    return this.documentsService.deleteDocumentField(
      studentId,
      'bachilleratoCert',
    );
  }

  @Delete(':studentId/delete/constanciaDerechosIMSS')
  @Roles('admin', 'user')
  async deleteConstanciaDerechosIMSS(@Param('studentId') studentId: number) {
    return this.documentsService.deleteDocumentField(
      studentId,
      'constanciaDerechosIMSS',
    );
  }

  @Delete(':studentId/delete/curp')
  @Roles('admin', 'user')
  async deleteCurp(@Param('studentId') studentId: number) {
    return this.documentsService.deleteDocumentField(studentId, 'curp');
  }

  @Delete(':studentId/delete/compDomicilio')
  @Roles('admin', 'user')
  async deleteCompDomicilio(@Param('studentId') studentId: number) {
    return this.documentsService.deleteDocumentField(
      studentId,
      'compDomicilio',
    );
  }

  @Delete(':studentId/delete/pagoInscripcion')
  @Roles('admin', 'user')
  async deletePagoInscripcion(@Param('studentId') studentId: number) {
    return this.documentsService.deleteDocumentField(
      studentId,
      'pagoInscripcion',
    );
  }

  @Delete(':studentId/delete/pagoPrope')
  @Roles('admin', 'user')
  async deletePagoPrope(@Param('studentId') studentId: number) {
    return this.documentsService.deleteDocumentField(studentId, 'pagoPrope');
  }

  @Delete(':studentId/delete/foto')
  @Roles('admin', 'user')
  async deleteFoto(@Param('studentId') studentId: number) {
    return this.documentsService.deleteDocumentField(studentId, 'foto');
  }

  @Delete(':studentId/delete/registroInscripcion')
  @Roles('admin', 'user')
  async deleteRegistroInscripcion(@Param('studentId') studentId: number) {
    return this.documentsService.deleteDocumentField(
      studentId,
      'registroInscripcion',
    );
  }

  @Patch(':studentId/update-status')
  @Roles('admin', 'user')
  async updateDocumentStatus(@Param('studentId') studentId: number) {
    return this.documentsService.updateDocumentStatus(studentId);
  }
}
