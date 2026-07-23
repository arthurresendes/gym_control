export const atualizarAluno = async (dados) => {
  const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
  const API_URL = `${BASE_URL}/api/v1/update_client`;

  const sessao = JSON.parse(localStorage.getItem("user_session"));
  const token = sessao?.token;

  try {
    const response = await fetch(API_URL, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dados),
    });

    if (!response.ok) throw new Error("Erro ao atualizar aluno");
    return await response.json();
  } catch (error) {
    console.error("Erro ao atualizar aluno:", error);
  }
};
