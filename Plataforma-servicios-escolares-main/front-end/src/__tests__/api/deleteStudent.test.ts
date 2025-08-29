import deleteStudent from "../../_mockApis/api/deleteStudent";

global.fetch = jest.fn();

describe('deleteStudent', () => {
  const mockToken = 'test-token';
  const endpoint = 'http://localhost:3000/students/';
  const mockStudentId = '12345';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería eliminar al estudiante cuando la respuesta es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({ ok: true });

    await deleteStudent(mockStudentId, mockToken);

    expect(fetch).toHaveBeenCalledWith(`${endpoint}${mockStudentId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mockToken}`,
      },
    });
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({ ok: false });

    await expect(deleteStudent(mockStudentId, mockToken)).rejects.toThrow('Failed to delete student');
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');
    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    await expect(deleteStudent(mockStudentId, mockToken)).rejects.toThrow(mockError);
  });
});
