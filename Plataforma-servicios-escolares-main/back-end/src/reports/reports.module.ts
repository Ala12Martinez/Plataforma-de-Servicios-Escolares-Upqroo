import { Module } from '@nestjs/common';
import { ReportService } from './reports.service';
import { ReportController } from './reports.controller';
import { StudentsModule } from '../students/students.module';
import { UsersModule } from '../users/users.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  controllers: [ReportController],
  providers: [ReportService],
  imports: [StudentsModule, UsersModule, ConfigModule],
})
export class ReportsModule {}
