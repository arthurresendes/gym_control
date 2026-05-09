import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "../../Style/home.module.css";
import {
  LayoutDashboard, Users, UserPlus, Wrench,
  LogOut, CalendarDays, AlertCircle, Dumbbell, TriangleAlert
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { formatarDataPorExtenso } from "../../utils/dateUtils";
import { getDashboardSummary } from "../../api/dashboardService";

const CARD_COLORS = ["#4f8ef7", "#f7564f", "#34d399", "#fbbf24"];

function Home() {
  const { user, logout } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await getDashboardSummary();
        setSummary(data);
      } catch (error) {
        console.error("Erro ao buscar resumo do dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  const cards = [
    {
      label: "Total de Alunos",
      value: summary?.total_alunos,
      icon: <Users size={32} strokeWidth={1.5} />,
      color: CARD_COLORS[0],
      sub: "alunos cadastrados",
    },
    {
      label: "Alunos com Mátricula expirada",
      value: summary?.alunos_inadimplentes,
      icon: <AlertCircle size={32} strokeWidth={1.5} />,
      color: CARD_COLORS[1],
      sub: "mensalidades vencidas",
    },
    {
      label: "Equipamentos",
      value: summary?.total_equipamentos,
      icon: <Dumbbell size={32} strokeWidth={1.5} />,
      color: CARD_COLORS[2],
      sub: "no total",
    },
    {
      label: "Em Manutenção",
      value: summary?.equipamentos_problema,
      icon: <TriangleAlert size={32} strokeWidth={1.5} />,
      color: CARD_COLORS[3],
      sub: "com problema",
    },
  ];

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div>
          <div className={styles.brand}>
            <h1>Gym Control</h1>
            <p>Gerenciamento de Academia</p>
          </div>

          <nav className={styles.navLinks}>
            <NavLink
              to="/home"
              className={({ isActive }) =>
                isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink
              }>
              <LayoutDashboard size={18} />
              Dashboard
            </NavLink>
            <NavLink to="/alunos" className={styles.navLink}>
              <Users size={18} />
              Alunos
            </NavLink>
            <NavLink to="/cadastro" className={styles.navLink}>
              <UserPlus size={18} />
              Cadastrar
            </NavLink>
            <NavLink to="/manutencao" className={styles.navLink}>
              <Wrench size={18} />
              Manutenção
            </NavLink>
          </nav>
        </div>

        <div className={styles.sidebarFooter}>
          <div className={styles.profileInfo}>
            <div className={styles.profileName}>Olá</div>
            <div className={styles.profileEmail}>{user?.email}</div>
          </div>
          <button onClick={logout} className={styles.logoutBtn}>
            <LogOut size={16} />
            Sair
          </button>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <h1>Dashboard</h1>
          <div className={styles.dateDisplay}>
            <CalendarDays size={15} />
            {formatarDataPorExtenso()}
          </div>
        </header>

        <section className={styles.dashboardGrid}>
          {cards.map((card, i) => (
            <div key={i} className={styles.dashCard}>
              {/* Topo: label + ícone */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.7px"
                }}>
                  {card.label}
                </span>
                <span style={{ color: card.color, opacity: 0.9 }}>
                  {card.icon}
                </span>
              </div>

              {/* Número */}
              <div>
                <div style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "2.75rem",
                  fontWeight: 700,
                  color: loading ? "var(--text-muted)" : card.color,
                  lineHeight: 1,
                  letterSpacing: "-1px",
                  transition: "color 0.4s"
                }}>
                  {loading ? "—" : card.value ?? "—"}
                </div>
                <div style={{
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                  marginTop: "0.4rem"
                }}>
                  {card.sub}
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default Home;
