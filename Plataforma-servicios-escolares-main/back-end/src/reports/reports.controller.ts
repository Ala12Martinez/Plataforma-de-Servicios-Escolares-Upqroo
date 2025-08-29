import { Controller, Get, Param, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { ReportService } from './reports.service';
import { AuthGuard } from '../users/guards/auth.guard';
import { RolesGuard } from '../users/guards/roles.guard';
import { Roles } from '../users/decorators/roles.decorator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
@ApiTags('Reportes')
@ApiBearerAuth('JWT-auth')
@Controller('report')
@UseGuards(AuthGuard, RolesGuard)
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Get(':studentId')
  @Roles('admin', 'user')
  async getStudentReport(
    @Param('studentId') studentId: string,
    @Res() res: Response,
  ): Promise<void> {
    await this.reportService.generateStudentReport(studentId, res);
  }
}
