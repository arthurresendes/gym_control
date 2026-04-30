import { useState } from "react";
import styles from "../../Style/Documentacao.module.css";
import Navbar from "../../components/layout/Navbar";

const NAVBAR_HEIGHT = 70;

const tables = [
    {
        name: "ALUNO",
        color: "#0e7490",
        bg: "#ecfeff",
        fields: ["id", "nome", "cpf", "email", "telefone", "idade", "situacao"],
    },
    {
        name: "ACADEMIA",
        color: "#15803d",
        bg: "#f0fdf4",
        fields: ["id", "nome", "cnpj", "horario_funcionamento"],
    },
    {
        name: "PLANO",
        color: "#0284c7",
        bg: "#f0f9ff",
        fields: ["id", "nome_plano", "preco"],
    },
    {
        name: "MENSALIDADE",
        color: "#b45309",
        bg: "#fffbeb",
        fields: ["id", "id_aluno", "id_plano", "data_pag", "data_ven"],
    },
    {
        name: "FUNCIONARIO",
        color: "#7c3aed",
        bg: "#faf5ff",
        fields: ["id", "nome", "email", "senha", "tipo_visualizacao"],
    },
    {
        name: "EQUIPAMENTO",
        color: "#4338ca",
        bg: "#eef2ff",
        fields: ["id", "nome", "id_academia"],
    },
    {
        name: "MANUTENCAO",
        color: "#dc2626",
        bg: "#fef2f2",
        fields: ["id", "id_equipamento", "data_manutencao", "status"],
    },
];

function Database() {
    const [active, setActive] = useState("ALUNO");
    const activeTable = tables.find((t) => t.name === active);

    return (
        <>
            <Navbar />

            <div
                style={{
                    display: "flex",
                    minHeight: "100vh",
                    paddingTop: `${NAVBAR_HEIGHT}px`,
                }}
            >
                {/* ── Sidebar ── */}
                <aside
                    style={{
                        width: "230px",
                        flexShrink: 0,
                        borderRight: "1px solid #e5e7eb",
                        background: "#f9fafb",
                        padding: "1.5rem 0",
                        position: "sticky",
                        top: `${NAVBAR_HEIGHT}px`, 
                        height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
                        overflowY: "auto",
                    }}
                >
                    <p
                        style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            letterSpacing: "0.08em",
                            color: "#9ca3af",
                            textTransform: "uppercase",
                            padding: "0 1.25rem",
                            marginBottom: "0.75rem",
                        }}
                    >
                        Tabelas
                    </p>

                    {tables.map((table) => {
                        const isActive = active === table.name;
                        return (
                            <button
                                key={table.name}
                                onClick={() => setActive(table.name)}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    padding: "9px 1.25rem",
                                    width: "100%",
                                    border: "none",
                                    borderLeft: isActive
                                        ? `3px solid ${table.color}`
                                        : "3px solid transparent",
                                    background: isActive ? table.bg : "transparent",
                                    color: isActive ? table.color : "#374151",
                                    fontWeight: isActive ? 600 : 400,
                                    fontSize: "14px",
                                    cursor: "pointer",
                                    textAlign: "left",
                                    transition: "all 0.15s",
                                }}
                            >
                                {table.name}
                            </button>
                        );
                    })}
                </aside>

                {/* ── Conteúdo ── */}
                <main style={{ flex: 1, padding: "2.5rem 3rem", maxWidth: "800px" }}>
                    {activeTable && (
                        <>
                            {/* Cabeçalho da tabela */}
                            <div style={{ marginBottom: "2rem" }}>
                                <h1
                                    style={{
                                        fontSize: "2rem",
                                        fontWeight: 700,
                                        color: activeTable.color,
                                        margin: "0 0 8px",
                                        letterSpacing: "-0.5px",
                                    }}
                                >
                                    {activeTable.name}
                                </h1>
                                <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>
                                    Documentação dos campos da tabela{" "}
                                    <code
                                        style={{
                                            background: activeTable.bg,
                                            color: activeTable.color,
                                            padding: "1px 6px",
                                            borderRadius: "4px",
                                            fontSize: "13px",
                                        }}
                                    >
                                        {activeTable.name}
                                    </code>
                                </p>
                            </div>

                            {/* Cards dos campos */}
                            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                {activeTable.fields.map((field) => (
                                    <div
                                        key={field}
                                        style={{
                                            padding: "1rem 1.25rem",
                                            border: "1px solid #e5e7eb",
                                            borderRadius: "8px",
                                            background: "#fff",
                                        }}
                                    >
                                        <code
                                            style={{
                                                fontSize: "14px",
                                                fontWeight: 600,
                                                color: activeTable.color,
                                                background: activeTable.bg,
                                                padding: "2px 8px",
                                                borderRadius: "4px",
                                            }}
                                        >
                                            {field}
                                        </code>
                                        <p
                                            style={{
                                                margin: "8px 0 0",
                                                color: "#9ca3af",
                                                fontSize: "13px",
                                            }}
                                        >
                                            Documentação a ser preenchida...
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </main>
            </div>
        </>
    );
}

export default Database;