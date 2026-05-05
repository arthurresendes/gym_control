// src/services/authService.js

const API_URL = "http://localhost:8000/api/v1/funcionario/login";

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

    // Se a resposta não for ok (401, 404, 500...), lançamos um erro
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || "Falha na autenticação");
    }

    const data = await response.json();

    // Criamos o objeto da sessão
    const sessao = {
        token: data.access_token || data.token,
        email: email
    };

    // Salvamos no storage
    localStorage.setItem("user_session", JSON.stringify(sessao));

    return sessao; // Retornamos os dados caso o componente precise de algo mais
};