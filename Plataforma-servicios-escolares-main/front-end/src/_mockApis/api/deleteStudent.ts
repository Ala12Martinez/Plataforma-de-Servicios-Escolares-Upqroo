




const deleteStudent = async (studentId: string, token: string): Promise<void> => {
    const response = await fetch(`http://localhost:3000/students/${studentId}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to delete student');
    }
};

export default deleteStudent;
