
export default async function deleteUser(userId: number, token: string): Promise<void> {
    try {
      const response = await fetch(`http://localhost:3000/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`, 
        },
      });
  
      if (!response.ok) {
        throw new Error('Error al eliminar el usuario');
      }
    } catch (error) {
      console.error('Error eliminando usuario:', error);
      throw error;
    }
  }
  