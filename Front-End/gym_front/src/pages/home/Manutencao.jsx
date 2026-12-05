import React, { useState, useMemo } from "react";
import { NavLink } from "react-router-dom";
import styles from "../../Style/home.module.css";
import { useAuth } from "../../hooks/useAuth";
import { useManutencao } from "../../hooks/useManutencao";
import { formatarDataPorExtenso } from "../../utils/dateUtils";
import EquipamentoCard from "../../components/EquipamentoCard";
import ModalManutencao from "../../components/ModalManutencao";
import { useBuscaEquipamento } from '../../hooks/useBuscaEquipamento'
import {
    LayoutDashboard, Users, Wrench,
    LogOut, CalendarDays, UserPlus,
    Plus, Search,
} from "lucide-react";
import logo from "../../assets/logo_gymControl.png";

const SkeletonCard = () => (
    <div style={{ background: "#fff", borderRadius: "14px", overflow: "hidden", border: "1px solid #F3F6FA" }}>
        <div style={{ height: 175, background: "linear-gradient(90deg,#F3F6FA 25%,#D9E3EF 50%,#F3F6FA 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.4s infinite" }} />
        <div style={{ padding: "1rem 1.15rem 1.15rem", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ height: 11, width: "35%", background: "#F3F6FA", borderRadius: 6 }} />
            <div style={{ height: 17, width: "70%", background: "#F3F6FA", borderRadius: 6 }} />
            <div style={{ height: 34, background: "#F3F6FA", borderRadius: 8, marginTop: 8 }} />
            <div style={{ height: 34, background: "#F3F6FA", borderRadius: 8 }} />
        </div>
    </div>
);

function Manutencao() {
    const { user, logout } = useAuth();
    const {
        equipamentos, carregando, erro, loadingStatusId,
        fetchEquipamentos, handleSolicitarManutencao, handleAtualizarStatus,
    } = useManutencao();

    const [modalAberto, setModalAberto] = useState(false);
    const [equipamentoModal, setEquipamentoModal] = useState(null);
    const { busca, setBusca } = useBuscaEquipamento();
    const [filtroStatus, setFiltroStatus] = useState("todos");

    const abrirModal = (equipamento) => { setEquipamentoModal(equipamento); setModalAberto(true); };
    const fecharModal = () => { setModalAberto(false); setEquipamentoModal(null); };

    const equipamentosFiltrados = useMemo(() => {
        return equipamentos.filter(eq => {
            const matchBusca = eq.nome.toLowerCase().includes(busca.toLowerCase());
            const matchStatus = filtroStatus === "todos" ? true : eq.status === filtroStatus;
            return matchBusca && matchStatus;
        });
    }, [equipamentos, busca, filtroStatus]);

    const countAtivo = equipamentos.filter(e => e.status === "Ativo").length;
    const countManutencao = equipamentos.filter(e => e.status === "Manutenção").length;

    return (
        <>
            <style>{`
                @keyframes spin    { to { transform: rotate(360deg); } }
                @keyframes modalIn { from { opacity:0; transform:scale(0.94) translateY(8px); } to { opacity:1; transform:scale(1) translateY(0); } }
                @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
                * { box-sizing: border-box; }
            `}</style>

            <div className={styles.container}>
                <aside className={styles.sidebar}>
                    <div>
                        <div className={styles.brand}>
                            <a href="/home"><img src={logo} alt="Logo Gym Control" width={'65px'} style={{ borderRadius: '5px', display: 'block', margin: '0 auto' }} /></a>
                            <p style={{ textAlign: 'center' }}>Gym Control - Gerenciamento de Academia</p>
                        </div>
                        <nav className={styles.navLinks}>
                            <NavLink to="/home" className={styles.navLink}><LayoutDashboard size={20} />Dashboard</NavLink>
                            <NavLink to="/alunos" className={styles.navLink}><Users size={20} />Alunos</NavLink>
                            <NavLink to="/cadastro" className={styles.navLink}><UserPlus size={20} />Cadastrar</NavLink>
                            <NavLink to="/manutencao" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}>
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

                <main className={styles.mainContent} style={{ background: "var(--bg)", fontFamily: "var(--font)" }}>

                    <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.75rem" }}>
                        <div>
                            <h1 style={{ margin: 0, fontSize: "1.7rem", fontWeight: 700, color: "#26384D", lineHeight: 1.2 }}>
                                Manutenção de Equipamentos
                            </h1>
                            <p style={{ margin: "5px 0 0", color: "#667085", fontSize: "0.88rem" }}>
                                Gerencie solicitações de manutenção dos aparelhos
                            </p>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <span style={{ color: "#667085", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "5px", whiteSpace: "nowrap" }}>
                                <CalendarDays size={14} />
                                {formatarDataPorExtenso()}
                            </span>
                        </div>
                    </header>

                    <div style={{ display: "flex", gap: "10px", marginBottom: "1.5rem", flexWrap: "wrap" }}>
                        <div style={{ flex: 1, minWidth: "200px", position: "relative" }}>
                            <Search size={15} color="#667085" style={{ position: "absolute", left: "13px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                            <input
                                type="text"
                                placeholder="Buscar por equipamento..."
                                value={busca}
                                onChange={e => setBusca(e.target.value)}
                                style={{
                                    width: "100%", padding: "10px 12px 10px 38px",
                                    border: "1px solid #D9E3EF", borderRadius: "8px",
                                    fontSize: "0.86rem", color: "#26384D",
                                    background: "#fff", outline: "none",
                                    fontFamily: "inherit", transition: "border-color 0.15s",
                                }}
                                onFocus={e => e.target.style.borderColor = "#24558A"}
                                onBlur={e => e.target.style.borderColor = "#D9E3EF"}
                            />
                        </div>
                        <select
                            value={filtroStatus}
                            onChange={e => setFiltroStatus(e.target.value)}
                            style={{
                                padding: "10px 14px", border: "1px solid #D9E3EF",
                                borderRadius: "8px", fontSize: "0.86rem",
                                color: "#26384D", background: "#fff",
                                outline: "none", fontFamily: "inherit",
                                cursor: "pointer", minWidth: "175px",
                            }}
                        >
                            <option value="todos">Todos ({equipamentos.length})</option>
                            <option value="Ativo">Ativo ({countAtivo})</option>
                            <option value="Manutenção">Em Manutenção ({countManutencao})</option>
                        </select>
                    </div>

                    {erro && (
                        <div style={{
                            background: "#fef2f2", border: "1px solid #fecaca",
                            borderRadius: "10px", padding: "11px 14px",
                            color: "#dc2626", fontSize: "0.86rem", marginBottom: "1.25rem",
                            display: "flex", alignItems: "center", justifyContent: "space-between",
                        }}>
                            {erro}
                            <button onClick={fetchEquipamentos} style={{ background: "none", border: "none", color: "#dc2626", cursor: "pointer", fontSize: "0.86rem", textDecoration: "underline", fontFamily: "inherit" }}>
                                Tentar novamente
                            </button>
                        </div>
                    )}

                    {carregando ? (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "1rem" }}>
                            {[1, 2, 3, 4].map(i => <SkeletonCard key={i} />)}
                        </div>
                    ) : equipamentosFiltrados.length === 0 ? (
                        <div style={{ textAlign: "center", padding: "4rem 2rem", color: "#667085" }}>
                            <Wrench size={42} strokeWidth={1} style={{ marginBottom: "1rem", color: "#cbd5e1" }} />
                            <p style={{ fontSize: "1rem", fontWeight: 600, color: "#667085", margin: "0 0 5px" }}>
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

            {modalAberto && equipamentoModal && (
                <ModalManutencao
                    equipamentoSelecionado={equipamentoModal}
                    onClose={fecharModal}
                    onEnviar={handleSolicitarManutencao}
                />
            )}
        </>
    );
}

export default Manutencao;