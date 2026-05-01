import { useState } from "react";
import Navbar from "../../components/layout/Navbar";

const NAVBAR_HEIGHT = 70;

const tables = [
    {
        name: "ALUNO",
        color: "#0e7490",
        bg: "#ecfeff",
        fields: [
            { name: "id", type: "int", constraint: "PK", description: "Identificador único do aluno, gerado automaticamente pelo banco.", example: "1, 2, 3..." },
            { name: "nome", type: "varchar(256)", constraint: null, description: "Nome completo do aluno.", example: "Arthur Resende Gomes" },
            { name: "cpf", type: "varchar(14)", constraint: "UK", description: "CPF do aluno. Deve ser único no sistema. Formato: 000.000.000-00. Contendo um verificador para o CPF.", example: "123.456.789-00" },
            { name: "email", type: "string", constraint: "UK", description: "E-mail único de contato do aluno.", example: "arthut@gmail.com" },
            { name: "idade", type: "int", constraint: null, description: "Idade do aluno em anos completos.", example: "20" },
            { name: "Já treinou", type: "boolean", constraint: null, description: "Informação para saber se necessita de um acompanhamento detalhado.", example: "true or false" },
        ],
    },
    {
        name: "ACADEMIA",
        color: "#15803d",
        bg: "#f0fdf4",
        fields: [
            { name: "id", type: "int", constraint: "PK", description: "Identificador único da academia.", example: "1, 2, 3..." },
            { name: "nome", type: "varchar(256)", constraint: null, description: "Nome fantasia da academia.", example: "GymControl Centro" },
            { name: "horario", type: "varchar(100)", constraint: null, description: "Horário de funcionamento da academia.", example: "Seg-Sex: 06h-22h, Sáb: 08h-18h" },
            { name: "id_endereco", type: "int", constraint: "FK", description: "Chave estrangeira para ligar com o endereço da academia.", example: "1" },
        ],
    },
    {
        name: "PLANOS",
        color: "#0284c7",
        bg: "#f0f9ff",
        fields: [
            { name: "id", type: "int", constraint: "PK", description: "Identificador único do plano.", example: "1, 2, 3..." },
            { name: "nome_plano", type: "varchar(50)", constraint: null, description: "Nome do plano de mensalidade.", example: "Basic, Platina, Gold" },
            { name: "preco", type: "float", constraint: null, description: "Valor mensal do plano em reais.", example: "89.99, 129.99 ,149.99" },
        ],
    },
    {
        name: "MENSALIDADE",
        color: "#b45309",
        bg: "#fffbeb",
        fields: [
            { name: "id", type: "int", constraint: "PK", description: "Identificador único do registro de mensalidade.", example: "1, 2, 3..." },
            { name: "id_aluno", type: "int", constraint: "FK", description: "Referência ao aluno que realizou o pagamento. Chave estrangeira para a tabela ALUNO.", example: "3" },
            { name: "id_plano", type: "int", constraint: "FK", description: "Referência ao plano contratado pelo aluno. Chave estrangeira para a tabela PLANO.", example: "2" },
            { name: "data_pag", type: "date", constraint: null, description: "Data em que o pagamento foi efetuado.", example: "2025-01-10" },
            { name: "data_ven", type: "date", constraint: null, description: "Data de vencimento da mensalidade.", example: "2025-02-10" },
        ],
    },
    {
        name: "FUNCIONARIO",
        color: "#7c3aed",
        bg: "#faf5ff",
        fields: [
            { name: "id", type: "int", constraint: "PK", description: "Identificador único do funcionário.", example: "1, 2, 3..." },
            { name: "email", type: "varchar(256)", constraint: "UK", description: "E-mail do funcionário. Usado para login no sistema. Deve ser único.", example: "maria@gymcontrol.com" },
            { name: "senha", type: "varchar(256)", constraint: null, description: "Senha de acesso ao sistema, armazenada com hash.", example: "$pbkdf2-sha256$29000$vbe2Ngbg3Lv3/h9D6F2LUQ$vszcU7CMSICyUXLf5.UUFZkm2/VA7SFGeBkd8R36Eu8" },
            { name: "tipo_visualizacao", type: "varchar(256)", constraint: null, description: "Nível de acesso do funcionário no sistema.", example: "admin, medium, basic" },
        ],
    },
    {
        name: "EQUIPAMENTO",
        color: "#4338ca",
        bg: "#eef2ff",
        fields: [
            { name: "id", type: "int", constraint: "PK", description: "Identificador único do equipamento.", example: "1, 2, 3..." },
            { name: "nome", type: "varchar(256)", constraint: null, description: "Nome ou modelo do equipamento.", example: "Esteira Athletic, Supino livre" },
            { name: "id_academia", type: "int", constraint: "FK", description: "Academia à qual o equipamento pertence. Chave estrangeira para a tabela ACADEMIA.", example: "1" },
        ],
    },
    {
        name: "MANUTENCAO",
        color: "#dc2626",
        bg: "#fef2f2",
        fields: [
            { name: "id", type: "int", constraint: "PK", description: "Identificador único do registro de manutenção.", example: "1, 2, 3..." },
            { name: "id_equipamento", type: "int", constraint: "FK", description: "Equipamento que recebeu a manutenção. Chave estrangeira para a tabela EQUIPAMENTO.", example: "5" },
            { name: "status", type: "varchar(256)", constraint: null, description: "Estado atual da manutenção.", example: "pendente, em andamento, concluída" },
        ],
    },
];

function ConstraintBadge({ constraint }) {
    const styles = {
        PK: { color: "#b45309", bg: "#fffbeb" },
        FK: { color: "#15803d", bg: "#f0fdf4" },
        UK: { color: "#7c3aed", bg: "#faf5ff" },
    };
    if (!constraint) return null;
    const s = styles[constraint];
    return (
        <span style={{ fontSize: "11px", fontWeight: 700, color: s.color, background: s.bg, padding: "2px 7px", borderRadius: "4px" }}>
            {constraint}
        </span>
    );
}

function Database() {
    const [active, setActive] = useState("ALUNO");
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
                                            <span style={{ fontSize: "12px", color: "#6b7280", background: "#f3f4f6", padding: "2px 8px", borderRadius: "4px" }}>
                                                {field.type}
                                            </span>
                                            <ConstraintBadge constraint={field.constraint} />
                                        </div>

                                        {/* Descrição */}
                                        <p style={{ margin: "0 0 8px", color: "#374151", fontSize: "14px", lineHeight: "1.5" }}>
                                            {field.description}
                                        </p>

                                        {/* Exemplo */}
                                        <p style={{ margin: 0, fontSize: "13px", color: "#9ca3af" }}>
                                            Exemplo:{" "}
                                            <code style={{ color: "#6b7280", background: "#f9fafb", padding: "1px 6px", borderRadius: "4px" }}>
                                                {field.example}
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

export default Database;