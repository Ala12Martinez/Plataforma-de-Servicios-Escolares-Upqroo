const updateStudentImms = async (schoolId: string, imms: boolean, token: string): Promise<any> => {
  try {
      const response = await fetch(`http://localhost:3000/students/${schoolId}/imms`, {
          method: "PATCH",
          headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`, 
          },
          body: JSON.stringify({ imms }),
      });

      if (!response.ok) {
          throw new Error(`Error al actualizar el IMSS: ${response.statusText}`);
      }

      const data = await response.json();
      return data;
  } catch (error) {
      console.error("Error en updateStudentImms:", error);
      throw error;
  }
};

export default updateStudentImms;
