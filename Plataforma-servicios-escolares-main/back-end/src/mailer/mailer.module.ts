import { Module } from '@nestjs/common';
import { EmailsController } from './mailer.controller';
import { MailerService } from './mailer.service';
import { UsersModule } from '../users/users.module';
import { ConfigModule } from '@nestjs/config';
import { StudentsModule } from '../students/students.module';

@Module({
  controllers: [EmailsController],
  providers: [MailerService],
  imports: [StudentsModule, UsersModule, ConfigModule],
})
export class MailerModule {}
