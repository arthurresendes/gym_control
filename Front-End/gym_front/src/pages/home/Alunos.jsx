import { NavLink } from "react-router-dom";
import styles from "../../Style/home.module.css";
import { useAuth } from "../../hooks/useAuth";
import { formatarDataPorExtenso } from "../../utils/dateUtils";
//import { listarAlunos } from "../../api/listagemAluno"
import { LayoutDashboard, Users, Dumbbell, Wrench, LogOut, CalendarDays, UserPlus, FilePlus2, HelpCircle } from "lucide-react";
//import { useState, useEffect } from "react";

function Alunos() {
  const { user, logout } = useAuth();
  /*
  const [alunos, setAlunos] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const carregarAlunos = async () => {
      try {
        setLoading(true);
        const data = await listarAlunos();
        setAlunos(data);
      } catch (error) {
        console.error("Erro ao carregar alunos:", error);
        setErro("Não foi possível carregar a lista de alunos.");
      } finally {
        setLoading(false);
      }
    };

    carregarAlunos();
  }, []);

  */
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
              className={styles.navLink}>
              <LayoutDashboard size={20} />
              Dashboard
            </NavLink>
            <NavLink to="/alunos" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}>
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
            <div className={styles.profileEmail}>{user?.email}</div>
          </div>
          <button onClick={logout} className={styles.logoutBtn}>
            <LogOut size={18} />
            Sair
          </button>
        </div>
      </aside>

      <main className={styles.mainContent}>
        <header className={styles.header}>
          <h1>Alunos</h1>
          <div className={styles.dateDisplay}>
            <CalendarDays size={18} />
            {formatarDataPorExtenso()}
          </div>
        </header>

      </main>
    </div>
  );
}

export default Alunos;