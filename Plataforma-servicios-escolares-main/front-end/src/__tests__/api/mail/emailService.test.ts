import { sendEmail } from "../../../_mockApis/api/mail/emailService";


// Mock de fetch
global.fetch = jest.fn();

describe('sendEmail', () => {
  const mockToken = 'test-token';
  const mockData = {
    to: 'test@example.com',
    subject: 'Prueba de correo',
    html: '<p>Contenido del correo</p>',
  };
  const endpoint = "http://localhost:3000/emails/send";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería enviar el correo correctamente', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
    });

    await sendEmail(mockData, mockToken);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${mockToken}`,
      },
      body: JSON.stringify(mockData),
    });
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    await expect(sendEmail(mockData, mockToken)).rejects.toThrow('Error al enviar el correo');

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${mockToken}`,
      },
      body: JSON.stringify(mockData),
    });
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');

    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(sendEmail(mockData, mockToken)).rejects.toThrow(mockError);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${mockToken}`,
      },
      body: JSON.stringify(mockData),
    });
  });
});
