import React from "react";
import { CheckCircle2, Loader2, Dumbbell, Clock, CheckCircle } from "lucide-react";

// Apenas dois status existentes no sistema
const STATUS_META = {
    Ativo: {
        label:       "Ativo",
        badgeColor:  "#16a34a",
        badgeBg:     "#dcfce7",
        border:      "#bbf7d0",
        icon:        <CheckCircle size={13} />,
        btnDisabled: true,
    },
    "Manutenção": {
        label:       "Em Manutenção",
        badgeColor:  "#b45309",
        badgeBg:     "#fef3c7",
        border:      "#fde68a",
        icon:        <Clock size={13} />,
        btnDisabled: false,
    },
};

// Fallback para equipamentos sem nenhum registro de manutenção (status null)
const SEM_REGISTRO = {
    label:       "Sem Registro",
    badgeColor:  "#6b7280",
    badgeBg:     "#f3f4f6",
    border:      "#e5e7eb",
    icon:        null,
    btnDisabled: false,
};

function EquipamentoCard({ equipamento, onSolicitarManutencao, onAtualizarStatus, loadingStatusId }) {
    const meta      = STATUS_META[equipamento.status] ?? SEM_REGISTRO;
    const isLoading = loadingStatusId === equipamento.id;
    const imgUrl    = `http://localhost:8000/src/fotosAparelhos/${equipamento.id}.jpg`;

    return (
        <article
            style={{
                background:    "#ffffff",
                border:        `1px solid ${meta.border}`,
                borderRadius:  "14px",
                overflow:      "hidden",
                display:       "flex",
                flexDirection: "column",
                boxShadow:     "0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
                transition:    "transform 0.18s ease, box-shadow 0.18s ease",
            }}
            onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.11)";
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)";
            }}
        >
            {/* Imagem */}
            <div style={{ position: "relative", height: "175px", background: "#f1f5f9", flexShrink: 0 }}>
                <img
                    src={imgUrl}
                    alt={equipamento.nome}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    onError={e => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                    }}
                />
                {/* Fallback sem foto */}
                <div style={{
                    display: "none", position: "absolute", inset: 0,
                    alignItems: "center", justifyContent: "center",
                    flexDirection: "column", gap: "6px",
                    background: "#f8fafc", color: "#94a3b8",
                }}>
                    <Dumbbell size={36} strokeWidth={1.2} />
                    <span style={{ fontSize: "0.72rem" }}>Sem foto</span>
                </div>

                {/* Badge de status */}
                <div style={{
                    position:     "absolute",
                    top:          "10px",
                    right:        "10px",
                    background:   meta.badgeBg,
                    color:        meta.badgeColor,
                    border:       `1px solid ${meta.border}`,
                    borderRadius: "20px",
                    padding:      "3px 10px",
                    fontSize:     "0.71rem",
                    fontWeight:   600,
                    display:      "flex",
                    alignItems:   "center",
                    gap:          "4px",
                }}>
                    {meta.icon}
                    {meta.label}
                </div>
            </div>

            {/* Body */}
            <div style={{ padding: "1rem 1.15rem 1.15rem", display: "flex", flexDirection: "column", gap: "0.85rem", flex: 1 }}>
                <div>
                    <span style={{ fontSize: "0.68rem", color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                        #{equipamento.id}
                    </span>
                    <h3 style={{ margin: "3px 0 0", fontSize: "1rem", fontWeight: 700, color: "#0f172a", lineHeight: 1.3 }}>
                        {equipamento.nome}
                    </h3>
                </div>

                {/* Ações */}
                <div style={{ display: "flex", flexDirection: "column", gap: "7px", marginTop: "auto" }}>
                    {/* Solicitar Manutenção */}
                    <button
                        onClick={() => onSolicitarManutencao(equipamento)}
                        style={{
                            background:    "#fffbeb",
                            border:        "1px solid #fde68a",
                            borderRadius:  "8px",
                            color:         "#92400e",
                            padding:       "8px 12px",
                            fontSize:      "0.8rem",
                            fontWeight:    600,
                            cursor:        "pointer",
                            fontFamily:    "inherit",
                            transition:    "background 0.15s, border-color 0.15s",
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#fef3c7"; e.currentTarget.style.borderColor = "#f59e0b"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "#fffbeb"; e.currentTarget.style.borderColor = "#fde68a"; }}
                    >
                        ⚠ Solicitar Manutenção
                    </button>

                    {/* Marcar como Ativo */}
                    <button
                        onClick={() => !meta.btnDisabled && !isLoading && onAtualizarStatus(equipamento.id)}
                        disabled={meta.btnDisabled || isLoading}
                        style={{
                            background:     "#f0fdf4",
                            border:         `1px solid ${meta.btnDisabled ? "#bbf7d0" : "#86efac"}`,
                            borderRadius:   "8px",
                            color:          meta.btnDisabled ? "#86efac" : "#15803d",
                            padding:        "8px 12px",
                            fontSize:       "0.8rem",
                            fontWeight:     600,
                            cursor:         meta.btnDisabled ? "default" : "pointer",
                            fontFamily:     "inherit",
                            display:        "flex",
                            alignItems:     "center",
                            justifyContent: "center",
                            gap:            "6px",
                            opacity:        meta.btnDisabled ? 0.5 : 1,
                            transition:     "background 0.15s",
                        }}
                        onMouseEnter={e => { if (!meta.btnDisabled) e.currentTarget.style.background = "#dcfce7"; }}
                        onMouseLeave={e => { if (!meta.btnDisabled) e.currentTarget.style.background = "#f0fdf4"; }}
                    >
                        {isLoading
                            ? <><Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} /> Atualizando...</>
                            : <><CheckCircle2 size={14} /> {meta.btnDisabled ? "Equipamento Ativo" : "Marcar como Ativo"}</>
                        }
                    </button>
                </div>
            </div>
        </article>
    );
}

export default EquipamentoCard;