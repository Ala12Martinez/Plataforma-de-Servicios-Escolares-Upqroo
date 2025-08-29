import { Module } from '@nestjs/common';
import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';
import { Student } from './entities/student.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Document } from '../documents/entities/document.entity';
import { MulterModule } from '@nestjs/platform-express';
import { Extension } from '../extensions/entities/extensions.entity';
import { DocumentsModule } from '../documents/documents.module';
import { ExtensionsModule } from '../extensions/extensions.module';
import { AuthGuard } from '../users/guards/auth.guard';
import { RolesGuard } from '../users/guards/roles.guard';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    UsersModule,
    ConfigModule,
    TypeOrmModule.forFeature([Student, Document, Extension]),
    MulterModule.register({
      dest: './uploads',
    }),
    DocumentsModule,
    ExtensionsModule,
  ],
  controllers: [StudentsController],
  providers: [StudentsService, AuthGuard, RolesGuard],
  exports: [StudentsService],
})
export class StudentsModule {}
