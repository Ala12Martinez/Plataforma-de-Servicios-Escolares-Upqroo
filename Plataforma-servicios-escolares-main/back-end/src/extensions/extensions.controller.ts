import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ExtensionsService } from './extensions.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { extensionMulterConfig } from '../common/multer/multer-config';
import { CreateExtensionDto } from './dto';
import { Roles } from '../users/decorators/roles.decorator';
import { AuthGuard } from '../users/guards/auth.guard';
import { RolesGuard } from '../users/guards/roles.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
@ApiTags('Prórrogas')
@ApiBearerAuth('JWT-auth')
@Controller('extensions')
@UseGuards(AuthGuard, RolesGuard)
export class ExtensionsController {
  constructor(private extensionService: ExtensionsService) {}

  @Post()
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('documentUrl', extensionMulterConfig))
  async create(
    @Body() createExtensionDto: CreateExtensionDto,
    @UploadedFile() documentUrl: Express.Multer.File,
  ) {
    return this.extensionService.create(createExtensionDto, documentUrl);
  }

  @Get()
  @Roles('admin', 'user')
  async findAll() {
    return this.extensionService.findAll();
  }

  @Get(':id')
  @Roles('admin', 'user')
  async findOne(@Param('id') id: number) {
    return this.extensionService.findOne(id);
  }

  @Delete(':id')
  @Roles('admin', 'user')
  async delete(@Param('id') id: number) {
    return this.extensionService.delete(id);
  }
}
