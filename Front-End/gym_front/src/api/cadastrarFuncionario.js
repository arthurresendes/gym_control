export const cadastrarFuncionario = async (payload) => {
    const sessao = JSON.parse(localStorage.getItem("user_session"));
    const token = sessao?.token;

    const response = await fetch("http://localhost:8000/api/v1/register_fun", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Erro ao cadastrar funcionário.");
    }

    return data;
};