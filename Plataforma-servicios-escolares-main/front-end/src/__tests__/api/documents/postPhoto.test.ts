import loadPhoto from "../../../_mockApis/api/documents/postPhoto";

// Mock de fetch
global.fetch = jest.fn();

describe('loadPhoto', () => {
  const file = new Blob(['dummy content'], { type: 'image/png' });
  const studentId = '123';
  const endpoint = `http://localhost:3000/documents/${studentId}/upload/foto`;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería cargar una foto correctamente', async () => {
    const mockResponse = { message: 'Foto cargada exitosamente' };

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await loadPhoto(file, studentId);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      body: expect.any(FormData),
    });
    expect(result).toEqual(mockResponse);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
    });

    await expect(loadPhoto(file, studentId)).rejects.toThrow('Error al cargar el archivo');

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      body: expect.any(FormData),
    });
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');

    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(loadPhoto(file, studentId)).rejects.toThrow(mockError);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      body: expect.any(FormData),
    });
  });
});
