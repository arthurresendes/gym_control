const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const URL = `${BASE_URL}/api/v1`;

const getToken = () => {
  const sessao = JSON.parse(localStorage.getItem("user_session"));
  return sessao?.token;
};

export const solicitarManutencao = async ({ id, nome, mensagem }) => {
  const response = await fetch(`${URL}/send_email_suport`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id, nome, mensagem }),
  });
  if (!response.ok)
    throw new Error(`Erro ${response.status} ao solicitar manutenção`);
  return await response.json();
};
