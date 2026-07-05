const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const BASE = `${BASE_URL}}/api/v1`;

export const checkEmail = async (email) => {
    const response = await fetch(`${BASE}/check_email?email=${encodeURIComponent(email)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || "Erro ao verificar email.");
    return data;
};

export const checkCodigo = async (email, codigo) => {
    const response = await fetch(`${BASE}/check_cod`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, codigo })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || "Código inválido.");
    return data;
};

export const alterarSenha = async (email, codigo, nova_senha, confirmar_senha) => {
    const response = await fetch(`${BASE}/alter_password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, codigo, nova_senha, confirmar_senha })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || "Erro ao alterar senha.");
    return data;
};