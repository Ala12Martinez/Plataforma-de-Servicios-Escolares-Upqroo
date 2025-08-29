import uploadExtension, { ExtensionData } from "../../_mockApis/api/postExtension";

global.fetch = jest.fn();

describe('uploadExtension', () => {
  const mockData: ExtensionData = {
    expirationDate: '2024-12-31',
    documentUrl: new File(['dummy content'], 'document.pdf', { type: 'application/pdf' }),
    student: 'student123',
  };
  const mockToken = 'test-token';
  const mockResponseData = { message: 'Prórroga cargada exitosamente' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería cargar la prórroga exitosamente y retornar el resultado', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockResponseData),
    });

    const result = await uploadExtension(mockData, mockToken);

    expect(fetch).toHaveBeenCalledWith('http://localhost:3000/extensions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${mockToken}`,
      },
      body: expect.any(FormData),
    });
    expect(result).toEqual(mockResponseData);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    await expect(uploadExtension(mockData, mockToken)).rejects.toThrow('Error al cargar la prórroga');
  });
});
