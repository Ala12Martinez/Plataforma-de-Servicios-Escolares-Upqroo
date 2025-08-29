




const deleteExtension = async (extensionId: string, token: string): Promise<void> => {
    const response = await fetch(`http://localhost:3000/extensions/${extensionId}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`, 
        },
    });

    if (!response.ok) {
        throw new Error('Failed to delete extension');
    }
};

export default deleteExtension;
