export const sendEmail = async (data: { to: string; subject: string; html: string }, token: string) => {
  const response = await fetch("http://localhost:3000/emails/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error("Error al enviar el correo");
  }
};
