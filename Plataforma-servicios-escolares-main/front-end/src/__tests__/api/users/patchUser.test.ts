import { updateUser,User } from "../../../_mockApis/api/users/patchUser";

global.fetch = jest.fn();

describe('updateUser', () => {
  const mockToken = 'test-token';
  const mockUserId = 1;
  const endpoint = `http://localhost:3000/users/${mockUserId}`;
  const mockUpdates: Partial<User> = { email: 'updated@example.com' };
  const mockUpdatedUser: User = { id: mockUserId, email: 'updated@example.com', role: 'admin' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería devolver el usuario actualizado cuando la respuesta es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockUpdatedUser,
    });

    const result = await updateUser(mockToken, mockUserId, mockUpdates);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${mockToken}`,
      },
      body: JSON.stringify(mockUpdates),
    });

    expect(result).toEqual(mockUpdatedUser);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    await expect(updateUser(mockToken, mockUserId, mockUpdates)).rejects.toThrow('Error al actualizar el usuario');
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');
    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(updateUser(mockToken, mockUserId, mockUpdates)).rejects.toThrow(mockError);
  });
});
