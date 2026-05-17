export const cadastrarAluno = async (payload) => {
    const sessao = JSON.parse(localStorage.getItem("user_session"));
    const token = sessao?.token;

    const response = await fetch("http://localhost:8000/api/v1/register_client", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
        if (Array.isArray(data.detail)) {
            const campo = data.detail[0]?.loc?.join(" -> ") || "";
            const msg = data.detail[0]?.msg || "Erro de validação.";
            throw new Error(`Erro no campo [${campo}]: ${msg}`);
        }
        throw new Error(data.detail || "Erro ao realizar o cadastro.");
    }

    return data;
};