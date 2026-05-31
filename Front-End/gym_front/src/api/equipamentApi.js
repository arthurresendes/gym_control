const BASE_URL = "http://localhost:8000/api/v1";

const getToken = () => {
    const sessao = JSON.parse(localStorage.getItem("user_session"));
    return sessao?.token;
};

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