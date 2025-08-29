import getOneStudent from "../../_mockApis/api/getOneStudent";


global.fetch = jest.fn();

describe('getOneStudent', () => {
  const mockStudentId = '12345';
  const mockToken = 'test-token';
  const endpoint = `http://localhost:3000/students/${mockStudentId}`;
  const mockStudentData = { id: mockStudentId, name: 'John Doe' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería retornar los datos del estudiante cuando la respuesta es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockStudentData),
    });

    const result = await getOneStudent(mockStudentId, mockToken);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${mockToken}`,
      },
    });
    expect(result).toEqual(mockStudentData);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: jest.fn().mockResolvedValueOnce({ message: 'Error al obtener el estudiante' }),
    });

    await expect(getOneStudent(mockStudentId, mockToken)).rejects.toThrow('Error al obtener el estudiante');
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');
    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(getOneStudent(mockStudentId, mockToken)).rejects.toThrow(mockError);
  });
});
