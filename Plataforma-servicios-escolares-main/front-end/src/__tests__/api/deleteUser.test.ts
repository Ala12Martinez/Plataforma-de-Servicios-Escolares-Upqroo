import { deleteUser } from "../../_mockApis/api/users/deleteUser";

global.fetch = jest.fn();

describe('deleteUser', () => {
  const mockToken = 'test-token';
  const mockUserId = 123;
  const endpoint = `http://localhost:3000/users/${mockUserId}`;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería eliminar un usuario exitosamente', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
    });

    await deleteUser(mockToken, mockUserId);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${mockToken}`,
      },
    });
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    await expect(deleteUser(mockToken, mockUserId)).rejects.toThrow('Error al eliminar el usuario');
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');
    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(deleteUser(mockToken, mockUserId)).rejects.toThrow(mockError);
  });
});
