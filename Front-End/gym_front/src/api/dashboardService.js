const API_URL = "http://localhost:8000/api/v1/dashboard_summary";

export const getDashboardSummary = async () => {
    const sessao = JSON.parse(localStorage.getItem("user_session"));
    const token = sessao?.token;

    const response = await fetch(API_URL, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        },
    });

    const data = await response.json();

    return data;
};
