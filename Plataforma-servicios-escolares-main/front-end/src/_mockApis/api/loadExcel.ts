const loadExcel = async (file, token) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`http://localhost:3000/students/load`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`
    },
    body: formData, 
  });

  if (!response.ok) {
    throw new Error("Error al cargar el archivo");
  }

  const result = await response.json();
  return result;
};

export default loadExcel;
