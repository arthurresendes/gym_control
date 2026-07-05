const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const API_URL = `${BASE_URL}/api/v1/funcionario/login`;

export const loginUsuario = async (email, senha) => {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', senha);

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Falha na autenticação");
    }

    const sessao = {
        token: data.access_token,
        email: email,
        visualizacao: data.tipo_visualizacao 
    };

    localStorage.setItem("user_session", JSON.stringify(sessao));

    return sessao;
};