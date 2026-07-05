export const cadastrarFuncionario = async (payload) => {
  const sessao = JSON.parse(localStorage.getItem("user_session"));
  const token = sessao?.token;
  const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
  const response = await fetch(`${BASE_URL}/api/v1/register_fun`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Erro ao cadastrar funcionário.");
  }

  return data;
};
