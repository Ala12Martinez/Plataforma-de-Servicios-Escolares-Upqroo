import createUser from "../../../_mockApis/api/users/createUser";

global.fetch = jest.fn();

describe('createUser', () => {
  const mockUser = { email: 'test@example.com', role: 'user' };
  const mockToken = 'test-token';
  const endpoint = 'http://localhost:3000/users';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería crear un usuario exitosamente', async () => {
    const mockResponse = { id: '123', ...mockUser };
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const result = await createUser(mockUser, mockToken);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      body: JSON.stringify(mockUser),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${mockToken}`,
      },
    });

    expect(result).toEqual(mockResponse);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    await expect(createUser(mockUser, mockToken)).rejects.toThrow('Error al crear el usuario');
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');
    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(createUser(mockUser, mockToken)).rejects.toThrow(mockError);
  });
});
