const getStudents = async (page = 1, search = "", situation = "1", token) => {
  const params = new URLSearchParams({ page: page.toString(), search });

  switch (situation) {
    case "1":
      // No aplicar filtros adicionales para "Todos"
      break;
    case "2":
      params.append("documentStatus", "COMPLETE");
      break;
    case "3":
      params.append("documentStatus", "PENDING");
      break;
    case "4":
      params.append("extensionStatus", "ACTIVE");
      break;
    case "5":
      params.append("extensionStatus", "EXPIRED");
      break;
    default:
      break;
  }

  const response = await fetch(
    `http://localhost:3000/students?${params.toString()}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
    }
  );

  if (!response.ok) {
    throw new Error("Error al traer los estudiantes");
  }

  const students = await response.json();
  return students;
};

export default getStudents;
