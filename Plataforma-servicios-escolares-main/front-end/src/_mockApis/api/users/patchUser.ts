export interface User {
    id: number;
    email: string;
    role: string;
  }
  
  export async function updateUser(token: string, userId: number, updates: Partial<User>): Promise<User> {
    try {
      const response = await fetch(`http://localhost:3000/users/${userId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
      });
  
      if (!response.ok) {
        throw new Error('Error al actualizar el usuario');
      }
  
      const updatedUser: User = await response.json();
      return updatedUser;
    } catch (error) {
      console.error('Error actualizando usuario:', error);
      throw error;
    }
  }