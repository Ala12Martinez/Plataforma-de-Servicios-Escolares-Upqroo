import deleteExtension from "../../_mockApis/api/deleteExtension";

global.fetch = jest.fn();

describe('deleteExtension', () => {
  const mockToken = 'test-token';
  const endpoint = 'http://localhost:3000/extensions/';
  const mockExtensionId = '12345';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería eliminar la extensión cuando la respuesta es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({ ok: true });

    await deleteExtension(mockExtensionId, mockToken);

    expect(fetch).toHaveBeenCalledWith(`${endpoint}${mockExtensionId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mockToken}`,
      },
    });
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({ ok: false });

    await expect(deleteExtension(mockExtensionId, mockToken)).rejects.toThrow('Failed to delete extension');
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');
    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(deleteExtension(mockExtensionId, mockToken)).rejects.toThrow(mockError);
  });
});
