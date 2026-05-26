const BASE_URL = "http://localhost:8000/api/v1";

const getToken = () => {
    const sessao = JSON.parse(localStorage.getItem("user_session"));
    return sessao?.token;
};

// GET /see_all_equipaments → [{ id, nome, status: "Ativo" | "Manutenção" | null }]
export const buscarEquipamentos = async () => {
    const response = await fetch(`${BASE_URL}/see_all_equipaments`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${getToken()}`,
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error(`Erro ${response.status} ao buscar equipamentos`);
    return await response.json();
};

// POST /send_email_suport — body: { id, nome, mensagem }
export const solicitarManutencao = async ({ id, nome, mensagem }) => {
    const response = await fetch(`${BASE_URL}/send_email_suport`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${getToken()}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, nome, mensagem }),
    });
    if (!response.ok) throw new Error(`Erro ${response.status} ao solicitar manutenção`);
    return await response.json();
};

// PATCH /update_manutencao{id}  (sem barra, conforme definido no router FastAPI)
export const atualizarStatusAtivo = async (id) => {
    const response = await fetch(`${BASE_URL}/update_manutencao${id}`, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${getToken()}`,
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error(`Erro ${response.status} ao atualizar status`);
    return await response.json();
};