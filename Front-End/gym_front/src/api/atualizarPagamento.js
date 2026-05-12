export const atualizarPagamento = async (id) => {
    const API_URL = `http://localhost:8000/api/v1/update_date/${id}`;
    
    const sessao = JSON.parse(localStorage.getItem("user_session"));
    const token = sessao?.token;

    try {
        const response = await fetch(API_URL, {
            method: "PATCH",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id }), 
        });

        if (!response.ok) throw new Error("Erro na requisição");
        
        return await response.json();
    } catch (error) {
        console.error("Erro ao atualizar status:", error);
    }
}
