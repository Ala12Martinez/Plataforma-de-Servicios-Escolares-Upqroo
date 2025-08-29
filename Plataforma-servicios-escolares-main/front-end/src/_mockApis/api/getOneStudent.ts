const getOneStudent = async (studentId: string, token: string) => {
    try {
        const response = await fetch(`http://localhost:3000/students/${studentId}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`, 
            },
        });
        
        if (!response.ok) {
            throw new Error("Error al obtener el estudiante");
        }
        
        const student = await response.json();
        return student;
    } catch (error) {
        console.error("There was a problem with the fetch operation:", error);
        throw error;
    }
};

export default getOneStudent;
