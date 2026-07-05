export const uploadFoto = async (tipo, id, base64) => {
  const sessao = JSON.parse(localStorage.getItem("user_session"));
  const token = sessao?.token;

  const blob = await fetch(base64).then((r) => r.blob());
  const formData = new FormData();
  formData.append("foto", blob, `${id}.jpg`);
  const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
  const response = await fetch(`${BASE_URL}/api/v1/upload_foto/${tipo}/${id}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });

  if (!response.ok) throw new Error("Erro ao enviar foto.");
  return await response.json();
};
