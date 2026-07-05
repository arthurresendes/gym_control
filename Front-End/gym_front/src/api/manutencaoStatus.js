const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const URL = `${BASE_URL}/api/v1`;

const getToken = () => {
    const sessao = JSON.parse(localStorage.getItem("user_session"));
    return sessao?.token;
};

export const atualizarStatusAtivo = async (id) => {
    const response = await fetch(`${URL}/update_manutencao/${id}`, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${getToken()}`,
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error(`Erro ${response.status} ao atualizar status`);
    return await response.json();
};