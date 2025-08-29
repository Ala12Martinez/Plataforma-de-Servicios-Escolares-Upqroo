const uploadDocument = async (studentId: string, documentType: string, file: File, token: string) => {
  const formData = new FormData();
  formData.append("file", file);

  const endpoint = `http://localhost:3000/documents/${studentId}/upload/${documentType}`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Error en la respuesta del servidor: ${errorText}`);
      throw new Error("Error al cargar el archivo");
    }

    try {
      const result = response;
      return result;
    } catch (jsonError) {
      console.error("Error al interpretar la respuesta JSON:", jsonError);
      throw new Error("Respuesta inesperada del servidor");
    }
  } catch (error) {
    console.error(`Error al cargar el documento ${documentType}:`, error);
    throw error;
  }
};

export default uploadDocument;
