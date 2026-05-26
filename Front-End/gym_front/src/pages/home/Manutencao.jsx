import React, { useState, useMemo } from "react";
import { NavLink } from "react-router-dom";
import styles from "../../Style/home.module.css";
import { useAuth } from "../../hooks/useAuth";
import { useManutencao } from "../../hooks/useManutencao";
import { formatarDataPorExtenso } from "../../utils/dateUtils";
import EquipamentoCard from "../../components/EquipamentoCard";
import ModalManutencao from "../../components/ModalManutencao";
import {
    LayoutDashboard, Users, Wrench,
    LogOut, CalendarDays, UserPlus,
    Plus, Search,
} from "lucide-react";

const SkeletonCard = () => (
    <div style={{ background: "#fff", borderRadius: "14px", overflow: "hidden", border: "1px solid #f1f5f9" }}>
        <div style={{ height: 175, background: "linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }} />
        <div style={{ padding: "1rem 1.15rem 1.15rem", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ height: 11, width: "35%", background: "#f1f5f9", borderRadius: 6, animation: "shimmer 1.4s infinite" }} />
            <div style={{ height: 17, width: "70%", background: "#f1f5f9", borderRadius: 6, animation: "shimmer 1.4s infinite" }} />
            <div style={{ height: 34, background: "#f1f5f9", borderRadius: 8, marginTop: 8, animation: "shimmer 1.4s infinite" }} />
            <div style={{ height: 34, background: "#f1f5f9", borderRadius: 8, animation: "shimmer 1.4s infinite" }} />
        </div>
    </div>
);

function Manutencao() {
    const { user, logout } = useAuth();
    const {
        equipamentos, carregando, erro, loadingStatusId,
        fetchEquipamentos, handleSolicitarManutencao, handleAtualizarStatus,
    } = useManutencao();

    const [modalAberto,      setModalAberto]      = useState(false);
    const [equipamentoModal, setEquipamentoModal]  = useState(null);
    const [busca,            setBusca]             = useState("");
    const [filtroStatus,     setFiltroStatus]      = useState("todos");

    const abrirModal = (equipamento = null) => { setEquipamentoModal(equipamento); setModalAberto(true); };
    const fecharModal = () => { setModalAberto(false); setEquipamentoModal(null); };

    const equipamentosFiltrados = useMemo(() => {
        return equipamentos.filter(eq => {
            const matchBusca  = eq.nome.toLowerCase().includes(busca.toLowerCase());
            const matchStatus =
                filtroStatus === "todos"        ? true :
                filtroStatus === "sem_registro" ? !eq.status :
                eq.status === filtroStatus;
            return matchBusca && matchStatus;
        });
    }, [equipamentos, busca, filtroStatus]);

    const countAtivo      = equipamentos.filter(e => e.status === "Ativo").length;
    const countManutencao = equipamentos.filter(e => e.status === "Manutenção").length;
    const countSemReg     = equipamentos.filter(e => !e.status).length;

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
                @keyframes spin    { to { transform: rotate(360deg); } }
                @keyframes modalIn { from { opacity:0; transform:scale(0.94) translateY(8px); } to { opacity:1; transform:scale(1) translateY(0); } }
                @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
                * { box-sizing: border-box; }
            `}</style>

            <div className={styles.container}>
                {/* Sidebar */}
                <aside className={styles.sidebar}>
                    <div>
                        <div className={styles.brand}>
                            <h1>Gym Control</h1>
                            <p>Gerenciamento de Academia</p>
                        </div>
                        <nav className={styles.navLinks}>
                            <NavLink to="/home" className={styles.navLink}><LayoutDashboard size={20} />Dashboard</NavLink>
                            <NavLink to="/alunos" className={styles.navLink}><Users size={20} />Alunos</NavLink>
                            <NavLink to="/cadastro" className={styles.navLink}><UserPlus size={20} />Cadastrar</NavLink>
                            <NavLink
                                to="/manutencao"
                                className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
                            >
                                <Wrench size={20} />Manutenção
                            </NavLink>
                        </nav>
                    </div>
                    <div className={styles.sidebarFooter}>
                        <div className={styles.profileInfo}>
                            <div className={styles.profileName}>Olá</div>
                            <div className={styles.profileEmail}>{user?.email}</div>
                        </div>
                        <button onClick={logout} className={styles.logoutBtn}><LogOut size={18} />Sair</button>
                    </div>
                </aside>

                {/* Main */}
                <main className={styles.mainContent} style={{ background: "#f8fafc", fontFamily: "'DM Sans', sans-serif" }}>

                    {/* Header */}
                    <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.75rem" }}>
                        <div>
                            <h1 style={{ margin: 0, fontSize: "1.7rem", fontWeight: 800, color: "#0f172a", lineHeight: 1.2 }}>
                                Manutenção de Equipamentos
                            </h1>
                            <p style={{ margin: "5px 0 0", color: "#64748b", fontSize: "0.88rem" }}>
                                Gerencie solicitações de manutenção dos aparelhos
                            </p>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <span style={{ color: "#94a3b8", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "5px", whiteSpace: "nowrap" }}>
                                <CalendarDays size={14} />
                                {formatarDataPorExtenso()}
                            </span>
                            <button
                                onClick={() => abrirModal(null)}
                                style={{
                                    background: "#2563eb", border: "none", borderRadius: "10px",
                                    color: "#fff", padding: "10px 16px",
                                    fontSize: "0.86rem", fontWeight: 700,
                                    cursor: "pointer", display: "flex", alignItems: "center", gap: "6px",
                                    fontFamily: "inherit", whiteSpace: "nowrap",
                                    transition: "background 0.15s, transform 0.1s",
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = "#1d4ed8"}
                                onMouseLeave={e => e.currentTarget.style.background = "#2563eb"}
                                onMouseDown={e  => e.currentTarget.style.transform = "scale(0.97)"}
                                onMouseUp={e    => e.currentTarget.style.transform = "scale(1)"}
                            >
                                <Plus size={16} strokeWidth={2.5} /> Nova Solicitação
                            </button>
                        </div>
                    </header>

                    {/* Busca + Filtro */}
                    <div style={{ display: "flex", gap: "10px", marginBottom: "1.5rem", flexWrap: "wrap" }}>
                        <div style={{ flex: 1, minWidth: "200px", position: "relative" }}>
                            <Search size={15} color="#94a3b8" style={{ position: "absolute", left: "13px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                            <input
                                type="text"
                                placeholder="Buscar por equipamento..."
                                value={busca}
                                onChange={e => setBusca(e.target.value)}
                                style={{
                                    width: "100%", padding: "10px 12px 10px 38px",
                                    border: "1.5px solid #e2e8f0", borderRadius: "10px",
                                    fontSize: "0.86rem", color: "#0f172a",
                                    background: "#fff", outline: "none",
                                    fontFamily: "inherit", transition: "border-color 0.15s",
                                }}
                                onFocus={e => e.target.style.borderColor = "#3b82f6"}
                                onBlur={e  => e.target.style.borderColor = "#e2e8f0"}
                            />
                        </div>
                        <select
                            value={filtroStatus}
                            onChange={e => setFiltroStatus(e.target.value)}
                            style={{
                                padding: "10px 14px", border: "1.5px solid #e2e8f0",
                                borderRadius: "10px", fontSize: "0.86rem",
                                color: "#374151", background: "#fff",
                                outline: "none", fontFamily: "inherit",
                                cursor: "pointer", minWidth: "175px",
                            }}
                        >
                            <option value="todos">Todos os Status ({equipamentos.length})</option>
                            <option value="Ativo">Ativo ({countAtivo})</option>
                            <option value="Manutenção">Em Manutenção ({countManutencao})</option>
                            {countSemReg > 0 && (
                                <option value="sem_registro">Sem Registro ({countSemReg})</option>
                            )}
                        </select>
                    </div>

                    {/* Erro */}
                    {erro && (
                        <div style={{
                            background: "#fef2f2", border: "1px solid #fecaca",
                            borderRadius: "10px", padding: "11px 14px",
                            color: "#dc2626", fontSize: "0.86rem", marginBottom: "1.25rem",
                            display: "flex", alignItems: "center", justifyContent: "space-between",
                        }}>
                            {erro}
                            <button
                                onClick={fetchEquipamentos}
                                style={{ background: "none", border: "none", color: "#dc2626", cursor: "pointer", fontSize: "0.86rem", textDecoration: "underline", fontFamily: "inherit" }}
                            >
                                Tentar novamente
                            </button>
                        </div>
                    )}

                    {/* Grid */}
                    {carregando ? (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "1rem" }}>
                            {[1,2,3,4].map(i => <SkeletonCard key={i} />)}
                        </div>
                    ) : equipamentosFiltrados.length === 0 ? (
                        <div style={{ textAlign: "center", padding: "4rem 2rem", color: "#94a3b8" }}>
                            <Wrench size={42} strokeWidth={1} style={{ marginBottom: "1rem", color: "#cbd5e1" }} />
                            <p style={{ fontSize: "1rem", fontWeight: 600, color: "#64748b", margin: "0 0 5px" }}>
                                Nenhum equipamento encontrado
                            </p>
                            <p style={{ fontSize: "0.84rem", margin: 0 }}>
                                {busca || filtroStatus !== "todos" ? "Tente ajustar os filtros." : "Nenhum equipamento cadastrado."}
                            </p>
                        </div>
                    ) : (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "1rem" }}>
                            {equipamentosFiltrados.map(eq => (
                                <EquipamentoCard
                                    key={eq.id}
                                    equipamento={eq}
                                    onSolicitarManutencao={abrirModal}
                                    onAtualizarStatus={handleAtualizarStatus}
                                    loadingStatusId={loadingStatusId}
                                />
                            ))}
                        </div>
                    )}
                </main>
            </div>

            {modalAberto && (
                <ModalManutencao
                    equipamentos={equipamentos}
                    equipamentoSelecionado={equipamentoModal}
                    onClose={fecharModal}
                    onEnviar={handleSolicitarManutencao}
                />
            )}
        </>
    );
}

export default Manutencao;