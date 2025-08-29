const deleteDocument = async (studentId: string, documentType: string, token: string): Promise<{ statusCode: number; message: string }> => {
  const endpoint = `http://localhost:3000/documents/${studentId}/delete/${documentType}`;

  try {
    const response = await fetch(endpoint, {
      method: "DELETE",
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Error en la respuesta del servidor: ${errorText}`);
      throw new Error("Error al eliminar el archivo");
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error(`Error al eliminar el documento ${documentType}:`, error);
    throw error;
  }
};

export default deleteDocument;
