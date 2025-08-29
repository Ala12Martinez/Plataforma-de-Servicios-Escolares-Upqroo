import updateStudentStatus from "../../_mockApis/api/patchStudentStatus";

global.fetch = jest.fn();

describe('updateStudentStatus', () => {
  const mockSchoolId = '12345';
  const mockStatus = true;
  const mockToken = 'test-token';
  const mockResponseData = { message: 'Status actualizado exitosamente' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería actualizar el status exitosamente y retornar el resultado', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockResponseData),
    });

    const result = await updateStudentStatus(mockSchoolId, mockStatus, mockToken);

    expect(fetch).toHaveBeenCalledWith(`http://localhost:3000/students/${mockSchoolId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mockToken}`,
      },
      body: JSON.stringify({ status: mockStatus }),
    });
    expect(result).toEqual(mockResponseData);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      statusText: 'Bad Request',
    });

    await expect(updateStudentStatus(mockSchoolId, mockStatus, mockToken)).rejects.toThrow('Error al actualizar el status: Bad Request');
  });
});
