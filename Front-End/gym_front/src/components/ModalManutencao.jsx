import React, { useState } from "react";
import { X, Send, CheckCircle2, Loader2, AlertTriangle } from "lucide-react";

function ModalManutencao({ equipamentos, equipamentoSelecionado, onClose, onEnviar }) {
    const [equipamentoId, setEquipamentoId] = useState(
        equipamentoSelecionado?.id ? String(equipamentoSelecionado.id) : ""
    );
    const [mensagem, setMensagem] = useState("");
    const [enviando, setEnviando] = useState(false);
    const [sucesso,  setSucesso]  = useState(false);
    const [erro,     setErro]     = useState("");

    const equipamentoAtual = equipamentos.find(e => e.id === Number(equipamentoId));
    const podeEnviar = equipamentoId && mensagem.trim().length >= 10;

    const handleEnviar = async () => {
        if (!podeEnviar) return;
        setEnviando(true);
        setErro("");
        const ok = await onEnviar({
            id:       Number(equipamentoId),
            nome:     equipamentoAtual?.nome ?? "",
            mensagem: mensagem.trim(),
        });
        setEnviando(false);
        if (ok) { setSucesso(true); setTimeout(onClose, 2000); }
        else    setErro("Falha ao enviar. Tente novamente.");
    };

    return (
        <div
            onClick={e => e.target === e.currentTarget && onClose()}
            style={{
                position:       "fixed",
                inset:          0,
                zIndex:         1000,
                background:     "rgba(15,23,42,0.5)",
                backdropFilter: "blur(4px)",
                display:        "flex",
                alignItems:     "center",
                justifyContent: "center",
                padding:        "1rem",
                fontFamily:     "'DM Sans', sans-serif",
            }}
        >
            <div style={{
                background:    "#ffffff",
                borderRadius:  "16px",
                width:         "100%",
                maxWidth:      "480px",
                boxShadow:     "0 24px 64px rgba(0,0,0,0.16)",
                animation:     "modalIn 0.22s cubic-bezier(.34,1.56,.64,1)",
                overflow:      "hidden",
            }}>
                {/* Header */}
                <div style={{
                    padding:        "1.25rem 1.5rem",
                    borderBottom:   "1px solid #f1f5f9",
                    display:        "flex",
                    justifyContent: "space-between",
                    alignItems:     "center",
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{
                            background: "#fef3c7", border: "1px solid #fde68a",
                            borderRadius: "9px", padding: "7px",
                            display: "flex", alignItems: "center",
                        }}>
                            <AlertTriangle size={17} color="#d97706" />
                        </div>
                        <div>
                            <h2 style={{ margin: 0, fontSize: "1rem", fontWeight: 700, color: "#0f172a" }}>
                                Nova Solicitação de Manutenção
                            </h2>
                            <p style={{ margin: "2px 0 0", fontSize: "0.78rem", color: "#64748b" }}>
                                O suporte será notificado por e-mail
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", display: "flex", padding: "4px" }}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div style={{ padding: "1.4rem 1.5rem 1.5rem" }}>
                    {sucesso ? (
                        <div style={{ textAlign: "center", padding: "1.5rem 0" }}>
                            <div style={{
                                width: 60, height: 60, borderRadius: "50%",
                                background: "#dcfce7", display: "flex",
                                alignItems: "center", justifyContent: "center", margin: "0 auto 1rem",
                            }}>
                                <CheckCircle2 size={30} color="#16a34a" />
                            </div>
                            <h3 style={{ margin: 0, color: "#0f172a" }}>Solicitação enviada!</h3>
                            <p style={{ color: "#64748b", fontSize: "0.88rem", marginTop: "6px" }}>
                                O suporte foi notificado com sucesso.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Select */}
                            <div style={{ marginBottom: "1rem" }}>
                                <label style={{ display: "block", marginBottom: "5px", fontSize: "0.8rem", fontWeight: 600, color: "#374151" }}>
                                    Equipamento *
                                </label>
                                <select
                                    value={equipamentoId}
                                    onChange={e => setEquipamentoId(e.target.value)}
                                    style={{
                                        width: "100%", padding: "10px 12px",
                                        border: "1.5px solid #e2e8f0", borderRadius: "9px",
                                        fontSize: "0.88rem", color: "#0f172a",
                                        background: "#f8fafc", outline: "none",
                                        fontFamily: "inherit", cursor: "pointer",
                                        boxSizing: "border-box",
                                    }}
                                    onFocus={e => { e.target.style.borderColor = "#3b82f6"; e.target.style.background = "#fff"; }}
                                    onBlur={e  => { e.target.style.borderColor = "#e2e8f0"; e.target.style.background = "#f8fafc"; }}
                                >
                                    <option value="">Selecione o aparelho...</option>
                                    {equipamentos.map(eq => (
                                        <option key={eq.id} value={eq.id}>#{eq.id} — {eq.nome}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Textarea */}
                            <div style={{ marginBottom: "1.25rem" }}>
                                <label style={{ display: "block", marginBottom: "5px", fontSize: "0.8rem", fontWeight: 600, color: "#374151" }}>
                                    Descrição do problema *
                                    <span style={{ color: "#94a3b8", fontWeight: 400, marginLeft: "4px" }}>(mín. 10 caracteres)</span>
                                </label>
                                <textarea
                                    value={mensagem}
                                    onChange={e => setMensagem(e.target.value)}
                                    placeholder="Descreva o problema encontrado no aparelho..."
                                    rows={4}
                                    style={{
                                        width: "100%", padding: "10px 12px",
                                        border: "1.5px solid #e2e8f0", borderRadius: "9px",
                                        fontSize: "0.88rem", color: "#0f172a",
                                        background: "#f8fafc", outline: "none",
                                        fontFamily: "inherit", resize: "vertical",
                                        lineHeight: 1.55, boxSizing: "border-box",
                                    }}
                                    onFocus={e => { e.target.style.borderColor = "#3b82f6"; e.target.style.background = "#fff"; }}
                                    onBlur={e  => { e.target.style.borderColor = "#e2e8f0"; e.target.style.background = "#f8fafc"; }}
                                />
                                <div style={{ textAlign: "right", fontSize: "0.72rem", color: "#94a3b8", marginTop: "3px" }}>
                                    {mensagem.length} caracteres
                                </div>
                            </div>

                            {/* Erro */}
                            {erro && (
                                <div style={{
                                    background: "#fef2f2", border: "1px solid #fecaca",
                                    borderRadius: "8px", padding: "9px 12px",
                                    color: "#dc2626", fontSize: "0.82rem", marginBottom: "1rem",
                                }}>
                                    {erro}
                                </div>
                            )}

                            {/* Botões */}
                            <div style={{ display: "flex", gap: "10px" }}>
                                <button
                                    onClick={onClose}
                                    style={{
                                        flex: 1, padding: "10px",
                                        background: "none", border: "1.5px solid #e2e8f0",
                                        borderRadius: "9px", color: "#64748b",
                                        fontSize: "0.88rem", fontWeight: 600,
                                        cursor: "pointer", fontFamily: "inherit",
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = "#94a3b8"}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = "#e2e8f0"}
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleEnviar}
                                    disabled={!podeEnviar || enviando}
                                    style={{
                                        flex: 2, padding: "10px",
                                        background: podeEnviar ? "#2563eb" : "#e2e8f0",
                                        border: "none", borderRadius: "9px",
                                        color: podeEnviar ? "#fff" : "#94a3b8",
                                        fontSize: "0.88rem", fontWeight: 700,
                                        cursor: podeEnviar ? "pointer" : "default",
                                        fontFamily: "inherit",
                                        display: "flex", alignItems: "center",
                                        justifyContent: "center", gap: "7px",
                                        transition: "background 0.15s",
                                    }}
                                    onMouseEnter={e => { if (podeEnviar) e.currentTarget.style.background = "#1d4ed8"; }}
                                    onMouseLeave={e => { if (podeEnviar) e.currentTarget.style.background = "#2563eb"; }}
                                >
                                    {enviando
                                        ? <><Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> Enviando...</>
                                        : <><Send size={15} /> Enviar ao Suporte</>
                                    }
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ModalManutencao;