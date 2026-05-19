export const atualizarPlano = async (id, plano) => {
    const API_URL = `http://localhost:8000/api/v1/update_plano/${id}`;

    const sessao = JSON.parse(localStorage.getItem("user_session"));
    const token = sessao?.token;

    try {
        const response = await fetch(API_URL, {
            method: "PATCH",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ plano })
        });

        if (!response.ok) throw new Error("Erro ao atualizar plano");
        return await response.json();
    } catch (error) {
        console.error("Erro ao atualizar plano:", error);
    }
}