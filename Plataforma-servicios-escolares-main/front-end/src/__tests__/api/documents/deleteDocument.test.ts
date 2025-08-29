import deleteDocument from "../../../_mockApis/api/documents/deleteDocument";

deleteDocument

// Mock de fetch
global.fetch = jest.fn();

describe('deleteDocument', () => {
  const studentId = '123';
  const documentType = 'actNac';
  const token = 'valid-token';
  const endpoint = `http://localhost:3000/documents/${studentId}/delete/${documentType}`;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería eliminar un documento correctamente', async () => {
    const mockResponse = { statusCode: 200, message: 'Documento eliminado exitosamente' };

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await deleteDocument(studentId, documentType, token);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    expect(result).toEqual(mockResponse);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    const mockErrorMessage = 'No se pudo eliminar el documento';

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      text: async () => mockErrorMessage,
    });

    await expect(deleteDocument(studentId, documentType, token)).rejects.toThrow(
      'Error al eliminar el archivo'
    );

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');

    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(deleteDocument(studentId, documentType, token)).rejects.toThrow(
      'Error al eliminar el documento actNac:'
    );

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  });
});
