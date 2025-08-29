

export const editUser = async (userId: any, updatedData: { email: string; role: string; }) => {
    console.log(userId,updatedData);
    const response = await fetch(`https://6719c3517fc4c5ff8f4e64ce.mockapi.io/api/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedData),
    });  
    return await response.json();
  };