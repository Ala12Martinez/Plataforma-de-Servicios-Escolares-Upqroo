import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { MailerService } from './mailer.service';
import { AuthGuard } from '../users/guards/auth.guard';
import { RolesGuard } from '../users/guards/roles.guard';
import { Roles } from '../users/decorators/roles.decorator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Correos')
@ApiBearerAuth('JWT-auth')
@Controller('emails')
@UseGuards(AuthGuard, RolesGuard)
export class EmailsController {
  constructor(private readonly mailerService: MailerService) {}

  @Post('send')
  @Roles('admin', 'user')
  async sendEmail(
    @Body('to') to: string,
    @Body('subject') subject: string,
    @Body('text') text: string,
    @Body('html') html?: string,
  ) {
    await this.mailerService.sendMail(to, subject, text, html);
    return { message: 'Correo enviado exitosamente' };
  }
}
