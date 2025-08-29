import uploadDocument from "../../../_mockApis/api/documents/postDocument";

// Mock de fetch
global.fetch = jest.fn();

describe('uploadDocument', () => {
  const studentId = '123';
  const documentType = 'actNac';
  const file = new File(['content'], 'document.pdf', { type: 'application/pdf' });
  const token = 'valid-token';
  const endpoint = `http://localhost:3000/documents/${studentId}/upload/${documentType}`;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería cargar un documento correctamente', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
    });

    const result = await uploadDocument(studentId, documentType, file, token);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: expect.any(FormData),
    });
    expect(result.ok).toBe(true);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    const mockErrorMessage = 'Error al cargar el archivo';

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      text: async () => mockErrorMessage,
    });

    await expect(uploadDocument(studentId, documentType, file, token)).rejects.toThrow(
      'Error al cargar el archivo'
    );

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: expect.any(FormData),
    });
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');

    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(uploadDocument(studentId, documentType, file, token)).rejects.toThrow(
      'Error al cargar el documento actNac:'
    );

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: expect.any(FormData),
    });
  });
});
