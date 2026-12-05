import { useState } from "react";
import { atualizarPlano } from "../api/atualizarPlano";

export function ModalAtualizarPlano({ alunoId, onClose, onSucesso }) {
    const [planoSelecionado, setPlanoSelecionado] = useState("");
    const [loading, setLoading] = useState(false);
    const [erro, setErro] = useState("");

    const handleConfirmar = async () => {
        if (!planoSelecionado) {
            setErro("Selecione um plano.");
            return;
        }
        setLoading(true);
        setErro("");
        try {
            await atualizarPlano(alunoId, parseInt(planoSelecionado));
            onSucesso();
            onClose();
        } catch (error) {
            setErro("Erro ao atualizar plano.", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: "fixed", inset: 0, backgroundColor: "rgba(15,30,50,0.5)",
            display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
        }}
            onClick={onClose}
        >
            <div style={{
                background: "#fff", borderRadius: "16px", padding: "2rem", width: "360px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column", gap: "1rem"
            }}
                onClick={(e) => e.stopPropagation()}
            >
                <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#26384D", margin: 0 }}>Atualizar Plano</h2>
                <p style={{ fontSize: "0.85rem", color: "#667085", margin: 0 }}>Selecione o novo plano para o aluno.</p>

                <select
                    value={planoSelecionado}
                    onChange={(e) => { setPlanoSelecionado(e.target.value); setErro(""); }}
                    style={{
                        width: "100%", padding: "0.65rem", borderRadius: "8px",
                        border: "1px solid #D9E3EF", fontSize: "0.95rem", color: "#26384D",
                        outline: "none", cursor: "pointer"
                    }}
                >
                    <option value="">Selecione um plano...</option>
                    <option value="1">Gold</option>
                    <option value="2">Basic</option>
                    <option value="3">Platina</option>
                </select>

                {erro && (
                    <p style={{ color: "#ef4444", fontSize: "0.85rem", margin: 0 }}>{erro}</p>
                )}

                <div style={{ display: "flex", gap: "0.75rem" }}>
                    <button onClick={onClose} style={{
                        flex: 1, padding: "0.65rem", borderRadius: "8px", border: "1px solid #D9E3EF",
                        background: "#F3F6FA", color: "#26384D", fontWeight: 600, cursor: "pointer", fontSize: "0.9rem"
                    }}>
                        Cancelar
                    </button>
                    <button onClick={handleConfirmar} disabled={loading} style={{
                        flex: 1, padding: "0.65rem", borderRadius: "8px", border: "none",
                        background: "#17365A", color: "#fff", fontWeight: 600, cursor: "pointer",
                        fontSize: "0.9rem", opacity: loading ? 0.7 : 1
                    }}>
                        {loading ? "Salvando..." : "Confirmar"}
                    </button>
                </div>
            </div>
        </div>
    );
}