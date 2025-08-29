import { Test, TestingModule } from '@nestjs/testing';
import { AuthGuard } from '../../src/users/guards/auth.guard';
import { RolesGuard } from '../../src/users/guards/roles.guard';
import { Reflector } from '@nestjs/core';
import { EmailsController } from '../../src/mailer/mailer.controller';
import { MailerService } from '../../src/mailer/mailer.service';

describe('EmailsController', () => {
  let controller: EmailsController;
  let mailerService: MailerService;

  // Mock del MailerService
  const mockMailerService = {
    sendMail: jest.fn(),
  };

  // Mocks de los guards
  const mockAuthGuard = {
    canActivate: jest.fn().mockReturnValue(true),
  };

  const mockRolesGuard = {
    canActivate: jest.fn().mockReturnValue(true),
  };

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [EmailsController],
      providers: [MailerService, Reflector],
    })
      .overrideProvider(MailerService)
      .useValue(mockMailerService)
      .overrideGuard(AuthGuard)
      .useValue(mockAuthGuard)
      .overrideGuard(RolesGuard)
      .useValue(mockRolesGuard)
      .compile();

    controller = moduleRef.get<EmailsController>(EmailsController);
    mailerService = moduleRef.get<MailerService>(MailerService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('sendEmail', () => {
    it('debería enviar un correo electrónico y retornar un mensaje de éxito', async () => {
      const to = 'recipient@example.com';
      const subject = 'Test Subject';
      const text = 'Test email body';
      const html = '<p>Test email body</p>';

      mockMailerService.sendMail.mockResolvedValue(undefined);

      const result = await controller.sendEmail(to, subject, text, html);

      expect(mailerService.sendMail).toHaveBeenCalledWith(
        to,
        subject,
        text,
        html,
      );
      expect(result).toEqual({ message: 'Correo enviado exitosamente' });
    });

    it('debería manejar errores al enviar el correo', async () => {
      const to = 'recipient@example.com';
      const subject = 'Test Subject';
      const text = 'Test email body';

      const error = new Error('Error al enviar el correo');
      mockMailerService.sendMail.mockRejectedValue(error);

      await expect(controller.sendEmail(to, subject, text)).rejects.toThrow(
        'Error al enviar el correo',
      );
      expect(mailerService.sendMail).toHaveBeenCalledWith(
        to,
        subject,
        text,
        undefined,
      );
    });
  });
});
