const BASE_URL = "http://localhost:8000/api/v1";

const getToken = () => {
    const sessao = JSON.parse(localStorage.getItem("user_session"));
    return sessao?.token;
};

export const atualizarStatusAtivo = async (id) => {
    const response = await fetch(`${BASE_URL}/update_manutencao/${id}`, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${getToken()}`,
            "Content-Type": "application/json",
        },
    });
    if (!response.ok) throw new Error(`Erro ${response.status} ao atualizar status`);
    return await response.json();
};