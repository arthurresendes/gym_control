import React from "react";
import { NavLink } from "react-router-dom";
import styles from "../../Style/home.module.css";
import { LayoutDashboard, Users,UserPlus, Dumbbell, Wrench, LogOut, CalendarDays } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { formatarDataPorExtenso } from "../../utils/dateUtils";

function Home() {
  const { user, logout } = useAuth();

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
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}>
              <LayoutDashboard size={20} />
              Dashboard
            </NavLink>
            <NavLink to="/alunos" className={styles.navLink}>
              <Users size={20} />
              Alunos
            </NavLink>
            <NavLink to="/cadastro" className={styles.navLink}>
              <UserPlus size={20} />
              Cadastrar
            </NavLink>
            <NavLink to="/manutencao" className={styles.navLink}>
              <Wrench size={20} />
              Manutenção
            </NavLink>
          </nav>
        </div>

        <div className={styles.sidebarFooter}>
          <div className={styles.profileInfo}>
            <div className={styles.profileName}>Olá</div>
            {/* Usamos o user?.email que vem do Hook */}
            <div className={styles.profileEmail}>{user?.email}</div>
          </div>
          {/* Usamos a função logout que vem do Hook */}
          <button onClick={logout} className={styles.logoutBtn}>
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <h1 style={{ marginTop: 2 }}>Dashboard</h1>
          <div className={styles.dateDisplay}>
            <CalendarDays size={18} />
            {/* Usamos a função importada diretamente */}
            {formatarDataPorExtenso()}
          </div>
        </header>

        {/* Container das 4 Divs */}
        <section className={styles.dashboardGrid}>
          <div className={styles.dashCard}>Dash 1</div>
          <div className={styles.dashCard}>Dash 2</div>
          <div className={styles.dashCard}>Dash 3</div>
          <div className={styles.dashCard}>Dash 4</div>
        </section>
      </main>
    </div>
  );
}

export default Home;