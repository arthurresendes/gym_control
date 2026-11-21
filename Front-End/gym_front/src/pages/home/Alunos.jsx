import { NavLink, useNavigate } from "react-router-dom";
import styles from "../../Style/home.module.css";
import { useAuth } from "../../hooks/useAuth";
import { formatarDataPorExtenso } from "../../utils/dateUtils";
import { listarAlunos } from "../../api/listagemAluno";
import { atualizarPagamento } from "../../api/atualizarPagamento";
import { atualizarStatus } from "../../api/atualizarStatus";
import { ModalAtualizarPlano } from "../../components/ModalAtualizarPlano";
import { LayoutDashboard, Users, Wrench, LogOut, CalendarDays, UserPlus, Search } from "lucide-react";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import menuStyles from "../../Style/Menu.module.css";
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import { useBuscaAluno } from "../../hooks/useBuscaAluno";
import Atualizar from "./Atualizar";
import logo from "../../assets/logo_gymControl.png";

function Alunos() {
  const { user, logout } = useAuth();
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const { busca, setBusca } = useBuscaAluno();
  const [dropdownAcima, setDropdownAcima] = useState(false);
  const [menuPos, setMenuPos] = useState({ right: 0 });
  const [modalPlano, setModalPlano] = useState({ aberto: false, alunoId: null });
  const navigate = useNavigate();

  const irParaAtualizar = (id) => {
    navigate(`/atualizarInfoAluno/${id}`)
  }

  const handleToggleMenu = (e, id) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const menuHeight = 200; // 4 ações + padding do dropdown
    // Abre pra cima se não couber embaixo e houver mais espaço em cima
    const deveIrParaCima = spaceBelow < menuHeight && spaceAbove > spaceBelow;
    setDropdownAcima(deveIrParaCima);

    // Posição fixa relativa à janela: não é cortada por overflow de nenhum container
    setMenuPos(
      deveIrParaCima
        ? { right: window.innerWidth - rect.right, bottom: window.innerHeight - rect.top + 4 }
        : { right: window.innerWidth - rect.right, top: rect.bottom + 4 }
    );
    setOpenMenuId(openMenuId === id ? null : id);
  };

  const alunosFiltrados = alunos.filter(aluno => {
    const mensalidade = aluno.mensalidades?.[0];
    return (
      aluno.nome.toLowerCase().includes(busca.toLowerCase()) ||
      aluno.email.toLowerCase().includes(busca.toLowerCase()) ||
      aluno.cpf.includes(busca) ||
      mensalidade?.plano?.nome_plano?.toLowerCase().includes(busca.toLowerCase()) ||
      mensalidade?.status?.toLowerCase().includes(busca.toLowerCase())
    );
  });

  const [checkAcess] = useState(() => {
    const sessao = JSON.parse(localStorage.getItem("user_session"));
    return sessao?.visualizacao;
  });
  const btnInativo = checkAcess != "admin";

  const handleExpulsar = async (id) => {
    await atualizarStatus(id);
    const data = await listarAlunos();
    setAlunos(data);
    setOpenMenuId(null);
  };

  const handleAtualizar = async (id) => {
    await atualizarPagamento(id);
    const data = await listarAlunos();
    setAlunos(data);
    setOpenMenuId(null);
  };

  const handleAbrirModalPlano = (e, id) => {
    e.stopPropagation();
    setOpenMenuId(null);
    setModalPlano({ aberto: true, alunoId: id });
  };

  const handleSucessoPlano = async () => {
    const data = await listarAlunos();
    setAlunos(data);
  };

  useEffect(() => {
    const handleClickOutside = () => setOpenMenuId(null);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Como o menu é fixed, fecha ao rolar/redimensionar para não ficar solto da linha
  useEffect(() => {
    if (openMenuId === null) return;
    const fechar = () => setOpenMenuId(null);
    window.addEventListener("scroll", fechar, true);
    window.addEventListener("resize", fechar);
    return () => {
      window.removeEventListener("scroll", fechar, true);
      window.removeEventListener("resize", fechar);
    };
  }, [openMenuId]);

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

  return (
    <div className={styles.container}>

      {modalPlano.aberto && (
        <ModalAtualizarPlano
          alunoId={modalPlano.alunoId}
          onClose={() => setModalPlano({ aberto: false, alunoId: null })}
          onSucesso={handleSucessoPlano}
        />
      )}

      <aside className={styles.sidebar}>
        <div>
          <div className={styles.brand}>
            <a href="/home"><img src={logo} alt="Logo Gym Control" width={'65px'} style={{ borderRadius: '5px', display: 'block', margin: '0 auto' }} /></a>
            <p style={{ textAlign: 'center' }}>Gym Control - Gerenciamento de Academia</p>
          </div>
          <nav className={styles.navLinks}>
            <NavLink to="/home" className={styles.navLink}>
              <LayoutDashboard size={20} />Dashboard
            </NavLink>
            <NavLink to="/alunos" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}>
              <Users size={20} />Alunos
            </NavLink>
            <NavLink to="/cadastro" className={styles.navLink}>
              <UserPlus size={20} />Cadastrar
            </NavLink>
            <NavLink to="/manutencao" className={styles.navLink}>
              <Wrench size={20} />Manutenção
            </NavLink>
          </nav>
        </div>
        <div className={styles.sidebarFooter}>
          <div className={styles.profileInfo}>
            <div className={styles.profileName}>Olá</div>
            <div className={styles.profileEmail}>{user?.email}</div>
          </div>
          <button onClick={logout} className={styles.logoutBtn}>
            <LogOut size={18} />Sair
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

        <section className={styles.contentSection}>
          {loading && <p>Carregando alunos</p>}
          {erro && <p className={styles.errorMessage}>{erro}</p>}

          {!loading && !erro && (
            <div className={styles.tableContainer}>
              <div className={menuStyles.searchWrapper}>
                <div className={menuStyles.searchContainer}>
                  <span className={menuStyles.searchIcon}>
                    <Search size={16} />
                  </span>
                  <input
                    type="text"
                    placeholder="Buscar pode ser feita sobre: nome, email, cpf, plano e status"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                    className={menuStyles.searchInput}
                  />
                </div>
              </div>

              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>E-MAIL</th>
                    <th>CPF</th>
                    <th>Idade</th>
                    <th>Já Treinou?</th>
                    <th>Data pagamento</th>
                    <th>Data vencimento</th>
                    <th>Plano</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {alunos.length > 0 ? (
                    alunosFiltrados.map((aluno) => {
                      const mensalidade = aluno.mensalidades?.[0];
                      return (
                        <tr key={aluno.id}>
                          <td>{aluno.nome}</td>
                          <td>{aluno.email}</td>
                          <td>{checkAcess === "admin" ? aluno.cpf : "-"}</td>
                          <td>{aluno.idade}</td>
                          <td>{aluno.ja_treinou ? "Sim" : "Não"}</td>
                          <td>{mensalidade?.data_pag ?? "—"}</td>
                          <td>{mensalidade?.data_ven ?? "—"}</td>
                          <td>{mensalidade?.plano?.nome_plano ?? "—"}</td>
                          <td style={{ textTransform: "capitalize" }}>{mensalidade?.status ?? "—"}</td>
                          <td>
                            <div className={menuStyles["menu-container"]}>
                              <button
                                className={menuStyles["three-dots-button"]}
                                onClick={(e) => handleToggleMenu(e, aluno.id)}
                              >
                                &#8942;
                              </button>

                              {openMenuId === aluno.id && createPortal(
                                <div
                                  className={menuStyles[dropdownAcima ? "options-dropdown-top" : "options-dropdown"]}
                                  style={menuPos}
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <ul>
                                    <li>
                                      <button onClick={(e) => { e.stopPropagation(); handleAtualizar(aluno.id); }} disabled={btnInativo}
                                        data-tooltip-id="my-tooltip"
                                        data-tooltip-content="Atualizar pagamento com mesmo plano."
                                      >
                                        Pagamento
                                      </button>
                                    </li>
                                    <li>
                                      <button onClick={(e) => handleAbrirModalPlano(e, aluno.id)} disabled={btnInativo}
                                        data-tooltip-id="my-tooltip"
                                        data-tooltip-content="Atualizar pagamento e alterar plano."
                                      >Atualizar Plano
                                      </button>
                                    </li>
                                    <li>
                                      <button onClick={(e) => { e.stopPropagation(); handleExpulsar(aluno.id); }} disabled={btnInativo}
                                        data-tooltip-id="my-tooltip"
                                        data-tooltip-content="Expulsar aluno."
                                      >
                                        Expulsar
                                      </button>
                                    </li>
                                    <li>
                                      <button onClick={() => irParaAtualizar(aluno.id)} disabled={btnInativo}
                                        data-tooltip-id="my-tooltip"
                                        data-tooltip-content="Atualizar informações do aluno."
                                      >
                                        Atualizar informações
                                      </button>
                                    </li>
                                  </ul>
                                </div>,
                                document.body
                              )}
                            </div>
                            <Tooltip id="my-tooltip" place="left" style={{ zIndex: 99999, fontSize: "12px", borderRadius: "10px" }} />
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="9">Nenhum aluno encontrado.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Alunos;