import { useState } from "react";
import Navbar from "../../components/layout/Navbar";

const NAVBAR_HEIGHT = 70;

const tables = [
     {
        name: "ROUTERS",
        color: "#15803d",
        bg: "#f0fdf4",
        fields: [
            {name: "routes_auth",libs: "FastAPI - SqlAlchemy - OAuth2", description: `Rota para login de funcionario. Passa como argumento um form_data para autenticação e pega a secção do banco de dados, valida se o email e senha está no banco e se estiver chama a função de criar_token_acesso do core.auth.
                
            Rota da api: api/v1/funcionario/login`},
            {name: "routes_padrao",libs: "FastAPI - SqlAlchemy - Datetime - Validate_docbr - Relativedelta", description: ` Criação das rotas padrões do gym_control.

                
                Rotas GET:
                    api/v1/: Retorna o nome do projeto, no caso Gym-Control

                    api/v1/see_all_clients: Faz uma query puxando todos os alunos cadastratdos no banco de dados, retornando dados valiosos para a academia. Rota será protegida pelo token bearer.

                    api/v1/see_employe_specific/{id}: Retorna um funcionario especifo pelo id(matrícula) passado como atributo, embora isso não vai ser renderizado no front-end é um endpoint importante para buscas internas.


                Rotas POST:
                    api/v1/register_client: Cadastro de aluno, necessario de visualização admin para cadastrar, sendo necessario passar todos atributos da tabela Aluno e da mensalidade para tal aluno.
                    
                    api/v1/register_fun: Cadastro de funcionario, necessario de visualização admin para cadastrar, criando um funcionario diretamente no banco de dados convertendo a senha para hash.
                `},
        ]
    },
    {
        name: "CORE",
        color: "#0e7490",
        bg: "#ecfeff",
        fields: [
            {name: "Auth",libs: "", description: ""},
            {name: "Configs",libs: "", description: ""},
            {name: "Database", libs: "",description: ""},
            {name: "Deps", libs: "",description: ""},
            {name: "Security", libs: "",description: ""}
        ]
    },
    {
        name: "MODELS",
        color: "#dc2626",
        bg: "#fef2f2",
        fields: [
            {name: "academia_model",libs: "", description: ""},
            {name: "aluno_model",libs: "", description: ""},
            {name: "equipamento_model", libs: "",description: ""},
            {name: "funcionario_model", libs: "",description: ""},
            {name: "mensalidade_model", libs: "",description: ""},
            {name: "plano_model", libs: "",description: ""}
        ]
    },
    {
        name: "SCHEMAS",
        color: "#b45309",
        bg: "#fffbeb",
        fields: [
            {name: "aluno_schema",libs: "", description: ""},
            {name: "funcionario_schema",libs: "", description: ""}
        ]
    },
    {
        name: "MAIN",
        color: "#0284c7",
        bg: "#f0f9ff",
        fields: [
            {name: "main.py",libs: "", description: ""},
        ]
    }
]




function Back() {
    const [active, setActive] = useState("ROUTERS");
    const activeTable = tables.find((t) => t.name === active);

    return (
        <>
            <Navbar />
            <div style={{ display: "flex", minHeight: "100vh", paddingTop: `${NAVBAR_HEIGHT}px` }}>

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
                    <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", color: "#9ca3af", textTransform: "uppercase", padding: "0 1.25rem", marginBottom: "0.75rem" }}>
                        Folders / Files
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
                                    justifyContent: "space-between",
                                    padding: "9px 1.25rem",
                                    width: "100%",
                                    border: "none",
                                    borderLeft: isActive ? `3px solid ${table.color}` : "3px solid transparent",
                                    background: isActive ? table.bg : "transparent",
                                    color: isActive ? table.color : "#374151",
                                    fontWeight: isActive ? 600 : 400,
                                    fontSize: "14px",
                                    cursor: "pointer",
                                    textAlign: "left",
                                    transition: "all 0.15s",
                                }}
                            >
                                <span>{table.name}</span>
                                <span style={{ fontSize: "11px", color: isActive ? table.color : "#9ca3af" }}>
                                    {table.fields.length} campos
                                </span>
                            </button>
                        );
                    })}
                </aside>

                {/* ── Conteúdo ── */}
                <main style={{ flex: 1, padding: "2.5rem 3rem", maxWidth: "800px" }}>
                    {activeTable && (
                        <>
                            {/* Cabeçalho */}
                            <div style={{ marginBottom: "2rem" }}>
                                <h1 style={{ fontSize: "2rem", fontWeight: 700, color: activeTable.color, margin: "0 0 8px", letterSpacing: "-0.5px" }}>
                                    {activeTable.name}
                                </h1>
                                <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>
                                    {activeTable.fields.length} campos documentados
                                </p>
                            </div>

                            {/* Cards dos campos */}
                            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                {activeTable.fields.map((field) => (
                                    <div
                                        key={field.name}
                                        style={{ padding: "1rem 1.25rem", border: "1px solid #e5e7eb", borderRadius: "8px", background: "#fff" }}
                                    >
                                        {/* Header do campo */}
                                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                                            <code style={{ fontSize: "14px", fontWeight: 600, color: activeTable.color, background: activeTable.bg, padding: "2px 8px", borderRadius: "4px" }}>
                                                {field.name}
                                            </code>
                                            <span style={{ fontSize: "12px", color: "#636569", background: "#f3f4f6", padding: "2px 8px", borderRadius: "4px", fontFamily: "Arial"}}>
                                                {field.libs}
                                            </span>
                                        </div>
                                        {/* Definição */}
                                        <p style={{ margin: 0, fontSize: "13px", color: "#949ca7" }}>
                                            Definição:{" "}
                                            <code style={{ color: "#6b7280", background: "#f9fafb", padding: "1px 6px", borderRadius: "4px",whiteSpace: "pre-line" }}>
                                                {field.description}
                                            </code>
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

export default Back;