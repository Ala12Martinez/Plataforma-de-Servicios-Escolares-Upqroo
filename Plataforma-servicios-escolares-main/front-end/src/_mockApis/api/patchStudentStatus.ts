const updateStudentStatus = async (schoolId: string, status: boolean, token: string): Promise<any> => {
  try {
      const response = await fetch(`http://localhost:3000/students/${schoolId}/status`, {
          method: "PATCH",
          headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
      });

      if (!response.ok) {
          throw new Error(`Error al actualizar el status: ${response.statusText}`);
      }

      const data = await response.json();
      return data;
  } catch (error) {
      console.error("Error en updateStudentStatus:", error);
      throw error;
  }
};

export default updateStudentStatus;
