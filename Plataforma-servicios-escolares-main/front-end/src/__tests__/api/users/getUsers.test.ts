import { fetchUsers, User } from "../../../_mockApis/api/users/getUsers";

global.fetch = jest.fn();

describe('fetchUsers', () => {
  const mockToken = 'test-token';
  const endpoint = 'http://localhost:3000/users';
  const mockUsers: User[] = [
    { id: 1, email: 'user1@example.com', role: 'admin' },
    { id: 2, email: 'user2@example.com', role: 'user' },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería devolver la lista de usuarios cuando la respuesta es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockUsers,
    });

    const users = await fetchUsers(mockToken);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${mockToken}`,
      },
    });

    expect(users).toEqual(mockUsers);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    await expect(fetchUsers(mockToken)).rejects.toThrow('Error al traer los usuarios');
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');
    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(fetchUsers(mockToken)).rejects.toThrow(mockError);
  });
});
