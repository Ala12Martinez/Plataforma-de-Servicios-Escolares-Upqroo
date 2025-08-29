


const loadPhoto = async (file: string | Blob, studentId: string) => {
    const formData = new FormData();
    formData.append("file", file);
  
    const response = await fetch(`http://localhost:3000/documents/${studentId}/upload/foto`, {
      method: "POST",
      body: formData, 
    });
  
    if (!response.ok) {
      throw new Error("Error al cargar el archivo");
    }
  
    const result = await response.json();
    return result;
  };
  
  export default loadPhoto;
  