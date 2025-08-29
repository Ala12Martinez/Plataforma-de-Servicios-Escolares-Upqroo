export interface ExtensionData {
  expirationDate: string;
  documentUrl: File;
  student: string;
}

const uploadExtension = async (data: ExtensionData, token: string) => {
  try {
      const formData = new FormData();
      formData.append("expirationDate", data.expirationDate);
      formData.append("documentUrl", data.documentUrl);
      formData.append("status", "Active");
      formData.append("student", data.student);

      const response = await fetch("http://localhost:3000/extensions", {
          method: "POST",
          headers: {
              "Authorization": `Bearer ${token}`, 
          },
          body: formData,
      });

      if (!response.ok) {
          throw new Error("Error al cargar la prórroga");
      }

      const result = await response.json();
      return result;
  } catch (error) {
      console.error("Error al cargar la prórroga:", error);
      throw error;
  }
};

export default uploadExtension;
