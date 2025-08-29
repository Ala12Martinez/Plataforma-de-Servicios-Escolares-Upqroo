import { editUser } from "../../_mockApis/api/editUser";

global.fetch = jest.fn();

describe('editUser', () => {
  const mockUserId = '1';
  const mockUpdatedData = { email: 'test@example.com', role: 'admin' };
  const endpoint = `https://6719c3517fc4c5ff8f4e64ce.mockapi.io/api/users/${mockUserId}`;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería editar el usuario y retornar la respuesta cuando es exitosa', async () => {
    const mockResponse = { id: mockUserId, ...mockUpdatedData };
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockResponse),
    });

    const result = await editUser(mockUserId, mockUpdatedData);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(mockUpdatedData),
    });
    expect(result).toEqual(mockResponse);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: jest.fn().mockResolvedValueOnce({ message: 'Error al editar el usuario' }),
    });

    await expect(editUser(mockUserId, mockUpdatedData)).rejects.toThrow('Error al editar el usuario');
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');
    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(editUser(mockUserId, mockUpdatedData)).rejects.toThrow(mockError);
  });
});
