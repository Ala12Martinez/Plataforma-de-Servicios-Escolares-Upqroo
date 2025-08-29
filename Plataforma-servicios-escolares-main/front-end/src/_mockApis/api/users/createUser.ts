
const createUser = async (user: Object, token: string) => {
  const response = await fetch(`http://localhost:3000/users`, {
    method: "POST",
    body: JSON.stringify(user),
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Error al crear el usuario");
  }

  const newUser = await response.json();
  return newUser;
};

export default createUser;
