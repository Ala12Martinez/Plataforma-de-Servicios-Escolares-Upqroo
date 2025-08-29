import loadExcel from "../../_mockApis/api/loadExcel";

global.fetch = jest.fn();

describe('loadExcel', () => {
  const mockFile = new File(['dummy content'], 'test.xlsx', { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const mockToken = 'test-token';
  const mockResponseData = { message: 'Archivo cargado exitosamente' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería cargar el archivo exitosamente y retornar el resultado', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockResponseData),
    });

    const result = await loadExcel(mockFile, mockToken);

    expect(fetch).toHaveBeenCalledWith('http://localhost:3000/students/load', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${mockToken}`,
      },
      body: expect.any(FormData),
    });
    expect(result).toEqual(mockResponseData);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    await expect(loadExcel(mockFile, mockToken)).rejects.toThrow('Error al cargar el archivo');
  });
});
