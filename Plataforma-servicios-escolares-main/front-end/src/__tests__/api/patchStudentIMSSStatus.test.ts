import updateStudentImms from "../../_mockApis/api/patchStudentIMSSStatus";

global.fetch = jest.fn();

describe('updateStudentImms', () => {
  const mockSchoolId = '12345';
  const mockImmsStatus = true;
  const mockToken = 'test-token';
  const mockResponseData = { message: 'IMSS actualizado exitosamente' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería actualizar el IMSS exitosamente y retornar el resultado', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockResponseData),
    });

    const result = await updateStudentImms(mockSchoolId, mockImmsStatus, mockToken);

    expect(fetch).toHaveBeenCalledWith(`http://localhost:3000/students/${mockSchoolId}/imms`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mockToken}`,
      },
      body: JSON.stringify({ imms: mockImmsStatus }),
    });
    expect(result).toEqual(mockResponseData);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      statusText: 'Bad Request',
    });

    await expect(updateStudentImms(mockSchoolId, mockImmsStatus, mockToken)).rejects.toThrow('Error al actualizar el IMSS: Bad Request');
  });
});
