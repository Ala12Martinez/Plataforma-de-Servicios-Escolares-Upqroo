import * as nodemailer from 'nodemailer';
import { MailerService } from '../../src/mailer/mailer.service';

jest.mock('nodemailer');

describe('MailerService', () => {
  let service: MailerService;
  let mockTransporter: nodemailer.Transporter;
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllMocks();

    // Configurar el mock para nodemailer.createTransport
    mockTransporter = {
      sendMail: jest.fn(),
    } as any;

    (nodemailer.createTransport as jest.Mock).mockReturnValue(mockTransporter);

    // Instanciar el servicio
    service = new MailerService();

    // Mockear las funciones de consola
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    // Restaurar las funciones de consola
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
  });

  it('debería enviar un correo electrónico exitosamente', async () => {
    const to = 'test@example.com';
    const subject = 'Test Email';
    const text = 'This is a test email';
    const html = '<p>This is a test email</p>';

    (mockTransporter.sendMail as jest.Mock).mockResolvedValue({});

    await service.sendMail(to, subject, text, html);

    expect(mockTransporter.sendMail).toHaveBeenCalledWith({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
      html,
    });
    expect(consoleLogSpy).toHaveBeenCalledWith('Correo enviado exitosamente');
  });

  it('debería manejar errores al enviar el correo electrónico', async () => {
    const to = 'test@example.com';
    const subject = 'Test Email';
    const text = 'This is a test email';

    const error = new Error('Error al enviar correo');
    (mockTransporter.sendMail as jest.Mock).mockRejectedValue(error);

    await expect(service.sendMail(to, subject, text)).rejects.toThrow(
      'Error al enviar el correo',
    );

    expect(mockTransporter.sendMail).toHaveBeenCalledWith({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
      html: undefined,
    });
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'Error al enviar correo:',
      error,
    );
  });
});
