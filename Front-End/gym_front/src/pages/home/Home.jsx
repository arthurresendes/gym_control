
import React, { useState, useEffect } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import styles from "../../Style/home.module.css";


import { LayoutDashboard, Users, Dumbbell, Wrench, LogOut, CalendarDays, UserPlus, FilePlus2, HelpCircle } from "lucide-react";

function Home() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Arthur"); 
  const [userEmail, setUserEmail] = useState("arthur@gmail.com"); 


  useEffect(() => {
  const buscarPerfil = async () => {
    try {
      const sessao = JSON.parse(localStorage.getItem("user_session"));
      const response = await fetch("http://127.0.0.1:8000/api/v1/funcionario/me", {
        headers: {
          "Authorization": `Bearer ${sessao?.token}`
        }
      });

      if (response.ok) {
        const usuario = await response.json();
        setUserName(usuario.nome); 
        setUserEmail(usuario.email);
      }
    } catch (error) {
      console.error("Erro ao carregar perfil:", error);
    }
  };

  buscarPerfil();
}, []);

  
  const handleLogout = () => {
        localStorage.removeItem("user_session");
    
    navigate("/");
  };


  const formatarData = () => {
    const data = new Date();
    const opcoes = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    return data.toLocaleDateString('pt-BR', opcoes);
  };

  
  const stats = [
    { title: "Total de Alunos", value: "?", icon: <Users size={24} color="#3b82f6"/> },
    { title: "Alunos Ativos", value: "?", icon: <Dumbbell size={24} color="#10b981"/> },
    { title: "Alunos Cadastrados esse mês", value: "?", icon: <FilePlus2 size={24} color="#a855f7"/> },
    { title: "Manutenções Pendentes", value: "?", icon: <Wrench size={24} color="#f97316"/> },
  ];

  return (
    <div className={styles.container}>
      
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
            <div className={styles.profileName}>{userName}</div>
            <div className={styles.profileEmail}>{userEmail}</div>
          </div>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </aside>

      <main className={styles.mainContent}>
        
      
        <header className={styles.header}>
          <h1>Dashboard</h1>
          <div className={styles.dateDisplay}>
            <CalendarDays size={18} />
            {formatarData()}
          </div>
        </header>

       
        <section className={styles.statGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              {stat.icon} {/* Ícone */}
              <div className={styles.statTitle}>{stat.title}</div> {/* Título */}
              <div className={styles.statValue}>{stat.value}</div> {/* Valor */}
            </div>
          ))}
        </section>

       
        <section className={styles.welcomeBanner}>
          <h2>Bem-vindo ao Gym Control!</h2>
          <p>
            O seu sistema completo de gerenciamento de academias. 
            Controle/Cadastro de alunos e manutenção de equipamentos em um só lugar.
          </p>
        </section>

        <section className={styles.quickActionsSection}>
          <div className={styles.quickActionsHeader}>Ações Rápidas</div>
          <div className={styles.quickActionGrid}>
            <button className={styles.actionButton}>
              <UserPlus size={32} color="#3b82f6" strokeWidth={1.5} />
              <div>
                <span className={styles.actionTitle}>Cadastrar Aluno</span>
                <span className={styles.actionDesc}>Adicionar novo aluno</span>
              </div>
            </button>
            <button className={styles.actionButton}>
              <Dumbbell size={32} color="#10b981" strokeWidth={1.5} />
              <div>
                <span className={styles.actionTitle}>Criar Treino</span>
                <span className={styles.actionDesc}>Nova ficha de treino</span>
              </div>
            </button>
            <button className={styles.actionButton}>
              <HelpCircle size={32} color="#f97316" strokeWidth={1.5} />
              <div>
                <span className={styles.actionTitle}>Ajuda & Suporte</span>
                <span className={styles.actionDesc}>Dúvidas sobre o sistema</span>
              </div>
            </button>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Home;