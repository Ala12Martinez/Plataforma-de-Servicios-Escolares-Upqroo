const createStudent = async (studentData, token) => {
  const response = await fetch("http://localhost:3000/students", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`, 
    },
    body: JSON.stringify(studentData),
  });

  if (!response.ok) {
    throw new Error("Error al crear el estudiante");
  }

  return await response.json();
};

export default createStudent;
