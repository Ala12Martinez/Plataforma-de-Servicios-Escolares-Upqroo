import { generateStudentReport } from "../../../_mockApis/api/report/generateReport";

// Mock de fetch y funciones del navegador
global.fetch = jest.fn();
global.URL.createObjectURL = jest.fn(() => 'mockURL');
document.createElement = jest.fn().mockReturnValue({
  setAttribute: jest.fn(),
  click: jest.fn(),
  remove: jest.fn(),
});

describe('generateStudentReport', () => {
  const mockStudentId = '12345';
  const mockToken = 'test-token';
  const endpoint = `http://localhost:3000/report/${mockStudentId}`;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('debería generar y descargar el reporte exitosamente', async () => {
    // Mock de respuesta exitosa
    const mockBlob = new Blob();
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      blob: () => Promise.resolve(mockBlob),
    });

    await generateStudentReport(mockStudentId, mockToken);

    // Verifica que fetch fue llamado correctamente
    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${mockToken}`,
      },
    });

    // Verifica que se crea el URL del blob y se hace el click en el enlace
    expect(global.URL.createObjectURL).toHaveBeenCalledWith(mockBlob);
    const linkElement = document.createElement('a');
    expect(linkElement.setAttribute).toHaveBeenCalledWith("download", `reporte-${mockStudentId}.pdf`);
    expect(linkElement.click).toHaveBeenCalled();
    expect(linkElement.remove).toHaveBeenCalled();
  });

  test('debería lanzar un error si la respuesta no es exitosa', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    console.error = jest.fn();

    await generateStudentReport(mockStudentId, mockToken);

    // Verifica que fetch fue llamado
    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${mockToken}`,
      },
    });

    // Verifica que el error fue registrado
    expect(console.error).toHaveBeenCalledWith("Error generating report:", new Error("Error al generar el reporte"));
  });

  test('debería manejar un error de red o de fetch', async () => {
    const mockError = new Error('Error de red');
    (fetch as jest.Mock).mockRejectedValueOnce(mockError);

    console.error = jest.fn();

    await generateStudentReport(mockStudentId, mockToken);

    // Verifica que fetch fue llamado
    expect(fetch).toHaveBeenCalledWith(endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${mockToken}`,
      },
    });

    // Verifica que el error de red fue registrado
    expect(console.error).toHaveBeenCalledWith("Error generating report:", mockError);
  });
});
