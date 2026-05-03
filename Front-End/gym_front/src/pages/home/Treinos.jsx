import React, { useState, useEffect } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import styles from "../../Style/home.module.css";


import { LayoutDashboard, Users, Dumbbell, Wrench, LogOut, CalendarDays, UserPlus, FilePlus2, HelpCircle } from "lucide-react";

function Treinos() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Carregando..."); 
  const [userEmail, setUserEmail] = useState(""); 

  useEffect(() => {
    const sessao = localStorage.getItem("user_session");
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
          <h1>Cadastrar</h1>
          <div className={styles.dateDisplay}>
            <CalendarDays size={18} />
            {formatarData()}
          </div>
        </header>

      </main>
    </div>
  );
}

export default Treinos;
