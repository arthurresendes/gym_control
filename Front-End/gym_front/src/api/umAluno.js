const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const umAluno = async (id) => {
  const sessao = JSON.parse(localStorage.getItem("user_session"));
  const token = sessao?.token;

  const res = await fetch(`${BASE_URL}/api/v1/see_client_specific/${id}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (res.status === 404) {
    throw new Error("Aluno não encontrado");
  }

  if (res.status === 401) {
    throw new Error("Sem autorização nessa página");
  }

  if (!res.ok) {
    throw new Error("Erro ao buscar aluno");
  }

  const dados = await res.json();

  return dados;
};
