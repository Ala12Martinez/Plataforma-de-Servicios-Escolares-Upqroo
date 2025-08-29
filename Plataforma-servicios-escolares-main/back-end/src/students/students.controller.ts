import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { Student } from './entities/student.entity';
import { FileInterceptor } from '@nestjs/platform-express';
import { FilterPaginationDto } from './dto/filter-pagination-user.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { RolesGuard } from '../users/guards/roles.guard';
import { AuthGuard } from '../users/guards/auth.guard';
import { Roles } from '../users/decorators/roles.decorator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Students')
@ApiBearerAuth('JWT-auth')
@Controller('students')
@UseGuards(AuthGuard, RolesGuard)
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  @Roles('admin', 'user')
  findAll(@Query() filterpaginationDto: FilterPaginationDto) {
    return this.studentsService.findAll(filterpaginationDto);
  }

  @Get(':term')
  @Roles('admin', 'user')
  findOne(@Param('term') term: string) {
    return this.studentsService.findOne(term);
  }

  @Post()
  @Roles('admin', 'user')
  create(@Body() createStudentDto: CreateStudentDto): Promise<Student> {
    return this.studentsService.create(createStudentDto);
  }

  @Post('load')
  @Roles('admin', 'user')
  @UseInterceptors(FileInterceptor('file'))
  async importData(@UploadedFile() file: Express.Multer.File) {
    const filePath = file.path;
    await this.studentsService.loadExcel(filePath);
    return { message: 'Data imported successfully' };
  }

  @Patch(':term')
  @Roles('admin', 'user')
  update(
    @Param('term') term: string,
    @Body() updateStudentDto: UpdateStudentDto,
  ): Promise<Student> {
    return this.studentsService.update(term, updateStudentDto);
  }

  @Patch(':term/status')
  @Roles('admin', 'user')
  updateStatus(
    @Param('term') term: string,
    @Body('status') status: boolean,
  ): Promise<Student> {
    return this.studentsService.updateStatus(term, status);
  }

  @Patch(':term/imms')
  @Roles('admin', 'user')
  updateImms(
    @Param('term') term: string,
    @Body('imms') imms: boolean,
  ): Promise<Student> {
    return this.studentsService.updateImms(term, imms);
  }

  @Delete(':term')
  @Roles('admin', 'user')
  delete(@Param('term') term: string) {
    return this.studentsService.delete(term);
  }
}
