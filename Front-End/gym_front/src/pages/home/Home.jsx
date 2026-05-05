import React, { useState, useEffect } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import styles from "../../Style/home.module.css";

import { LayoutDashboard, Users, Dumbbell, Wrench, LogOut, CalendarDays, TextAlignCenter } from "lucide-react";

function Home() {
  const navigate = useNavigate();
  const [userEmail, setEmail] = useState('');

  useEffect(() => {
    const sessao = localStorage.getItem('user_session');
    if (sessao) {
      const dados = JSON.parse(sessao);
      setEmail(dados.email);
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user_session");
    navigate("/");
  };

  const formatarData = () => {
    const data = new Date();
    const opcoes = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    return data.toLocaleDateString('pt-BR', opcoes);
  };

  return (
    <div className={styles.container}>
      {/* Sidebar - Mantida conforme original */}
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
            <NavLink to="/treinos" className={styles.navLink}>
              <Dumbbell size={20} />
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
            <div className={styles.profileEmail}>{userEmail}</div>
          </div>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </aside>

      {/* Conteúdo Principal */}
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <h1 style={{marginTop: 2,}}>Dashboard</h1>
          <div className={styles.dateDisplay}>
            <CalendarDays size={18} />
            {formatarData()}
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