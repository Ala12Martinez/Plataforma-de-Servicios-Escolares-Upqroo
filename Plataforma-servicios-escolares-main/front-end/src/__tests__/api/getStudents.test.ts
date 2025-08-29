import getStudents from "../../_mockApis/api/getStudents";

global.fetch = jest.fn();

describe('getStudents', () => {
  const mockToken = 'test-token';
  const mockPage = 1;
  const mockSearch = '';
  const mockStudentsData = [{ id: 1, name: 'John Doe' }];
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería retornar los datos de estudiantes sin filtros adicionales', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockStudentsData),
    });

    const result = await getStudents(mockPage, mockSearch, '1', mockToken);

    expect(fetch).toHaveBeenCalledWith(`http://localhost:3000/students?page=1&search=`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mockToken}`,
      },
    });
    expect(result).toEqual(mockStudentsData);
  });

  test('debería aplicar filtro "documentStatus=COMPLETE" cuando situation es "2"', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockStudentsData),
    });

    const result = await getStudents(mockPage, mockSearch, '2', mockToken);

    expect(fetch).toHaveBeenCalledWith(`http://localhost:3000/students?page=1&search=&documentStatus=COMPLETE`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mockToken}`,
      },
    });
    expect(result).toEqual(mockStudentsData);
  });

  test('debería aplicar filtro "documentStatus=PENDING" cuando situation es "3"', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockStudentsData),
    });

    const result = await getStudents(mockPage, mockSearch, '3', mockToken);

    expect(fetch).toHaveBeenCalledWith(`http://localhost:3000/students?page=1&search=&documentStatus=PENDING`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mockToken}`,
      },
    });
    expect(result).toEqual(mockStudentsData);
  });

  test('debería aplicar filtro "extensionStatus=ACTIVE" cuando situation es "4"', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: jest.fn().mockResolvedValueOnce(mockStudentsData),
    });

    const result = await getStudents(mockPage, mockSearch, '4', mockToken);

    expect(fetch).toHaveBeenCalledWith(`http://localhost:3000/students?page=1&search=&extensionStatus=ACTIVE`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mockToken}`,
      },
    });
    expect(result).toEqual(mockStudentsData);
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: jest.fn().mockResolvedValueOnce({ message: 'Error al traer los estudiantes' }),
    });

    await expect(getStudents(mockPage, mockSearch, '1', mockToken)).rejects.toThrow('Error al traer los estudiantes');
  });
});
