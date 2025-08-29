import createStudent from "../../_mockApis/api/createStudent";


global.fetch = jest.fn();

describe('createStudent', () => {
  const mockToken = 'test-token';
  const endpoint = 'http://localhost:3000/students';
  const mockStudentData = { name: 'John Doe', age: 21, career: 'Engineering' };
  const mockCreatedStudent = { id: 1, ...mockStudentData };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería devolver el estudiante creado cuando la respuesta es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockCreatedStudent,
    });

    const result = await createStudent(mockStudentData, mockToken);

    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mockToken}`,
      },
      body: JSON.stringify(mockStudentData),
    });

    expect(result).toEqual(mockCreatedStudent);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    await expect(createStudent(mockStudentData, mockToken)).rejects.toThrow('Error al crear el estudiante');
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');
    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(createStudent(mockStudentData, mockToken)).rejects.toThrow(mockError);
  });
});
