import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "../../Style/home.module.css";
import { useAuth } from "../../hooks/useAuth";
import { formatarDataPorExtenso } from "../../utils/dateUtils";
import {
  LayoutDashboard, Users, Wrench, LogOut, CalendarDays,
  UserPlus, CheckCircle2, AlertTriangle
} from "lucide-react";

// URL BASE DA API
const API_BASE_URL = "http://localhost:8000";

function Cadastrar() {

  // AUTENTICAÇÃO - pega o usuário, token e função de logout do hook
  const { user, token, logout } = useAuth();

  // ESTADO DO FORMULÁRIO
  const [cpf, setCpf] = useState(""); // CPF separado pois tem máscara própria

  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    idade: "",
    ja_treinou: false,
    id_plano: ""
  });

  const [loadingCadastro, setLoadingCadastro] = useState(false); // controla o botão enquanto envia
  const [mensagemFeedback, setMensagemFeedback] = useState({ tipo: "", texto: "" }); // exibe erro ou sucesso


  // MÁSCARA DE CPF
  // Formata o CPF progressivamente enquanto o usuário digita: 000.000.000-00

  const aplicarMascaraCPF = (value) => {
    const apenasNumeros = value.replace(/\D/g, "");
    if (apenasNumeros.length <= 3) return apenasNumeros;
    if (apenasNumeros.length <= 6) return `${apenasNumeros.slice(0, 3)}.${apenasNumeros.slice(3)}`;
    if (apenasNumeros.length <= 9) return `${apenasNumeros.slice(0, 3)}.${apenasNumeros.slice(3, 6)}.${apenasNumeros.slice(6)}`;
    return `${apenasNumeros.slice(0, 3)}.${apenasNumeros.slice(3, 6)}.${apenasNumeros.slice(6, 9)}-${apenasNumeros.slice(9, 11)}`;
  };

  // HANDLER DO CPF
  // Aplica a máscara e limpa mensagens de erro ao digitar

  const handleCpfChange = (e) => {
    const valorMascarado = aplicarMascaraCPF(e.target.value);
    setCpf(valorMascarado);
    setMensagemFeedback({ tipo: "", texto: "" });
  };


  // HANDLER DOS DEMAIS CAMPOS
  // Atualiza o estado do formulário para inputs e checkboxes

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };


  // SUBMIT DO FORMULÁRIO
  // Valida, monta o payload e envia para a API

  const handleSubmitCadastro = async (e) => {
    e.preventDefault();

    // Validação: CPF precisa ter 11 dígitos
    const cpfLimpo = cpf.replace(/\D/g, "");
    if (cpfLimpo.length !== 11) {
      setMensagemFeedback({ tipo: "erro", texto: "Por favor, preencha o CPF completo." });
      return;
    }

    setLoadingCadastro(true);
    setMensagemFeedback({ tipo: "", texto: "" });

    try {
      // Monta o objeto que será enviado para a API
      const payload = {
        id: 0,
        nome: formData.nome,
        email: formData.email,
        cpf: cpfLimpo,
        idade: parseInt(formData.idade) || 0,
        ja_treinou: formData.ja_treinou,
        id_plano: parseInt(formData.id_plano) || 0
      };

      // Recupera o token de autenticação do localStorage
      const sessao = JSON.parse(localStorage.getItem("user_session"));
      const tokenAutenticacao = token || user?.token || sessao?.token;

      // Envia o cadastro para a API
      const response = await fetch(`${API_BASE_URL}/api/v1/register_client`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${tokenAutenticacao}`
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      // Trata erros retornados pela API
      if (!response.ok) {
        if (Array.isArray(data.detail)) {
          const campoComErro = data.detail[0]?.loc?.join(" -> ") || "";
          const msgErro = data.detail[0]?.msg || "Erro de validação.";
          throw new Error(`Erro no campo [${campoComErro}]: ${msgErro}`);
        }
        throw new Error(data.detail || "Erro ao realizar o cadastro.");
      }

      // Sucesso: exibe mensagem e limpa o formulário
      setMensagemFeedback({ tipo: "sucesso", texto: "Cliente cadastrado com sucesso!" });
      setCpf("");
      setFormData({ nome: "", email: "", idade: "", ja_treinou: false, id_plano: "" });

    } catch (error) {
      setMensagemFeedback({ tipo: "erro", texto: error.message });
    } finally {
      setLoadingCadastro(false);
    }
  };


  // RENDERIZAÇÃO

  return (
    <div className={styles.container}>

      {/* SIDEBAR - Menu lateral de navegação */}
      <aside className={styles.sidebar}>
        <div>
          <div className={styles.brand}>
            <h1>Gym Control</h1>
            <p>Gerenciamento de Academia</p>
          </div>
          <nav className={styles.navLinks}>
            <NavLink to="/home" className={styles.navLink}>
              <LayoutDashboard size={20} />
              Dashboard
            </NavLink>
            <NavLink to="/alunos" className={styles.navLink}>
              <Users size={20} />
              Alunos
            </NavLink>
            <NavLink
              to="/cadastro"
              className={({ isActive }) =>
                isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink
              }
            >
              <UserPlus size={20} />
              Cadastrar
            </NavLink>
            <NavLink to="/manutencao" className={styles.navLink}>
              <Wrench size={20} />
              Manutenção
            </NavLink>
          </nav>
        </div>

        {/* Rodapé da sidebar com info do usuário e botão de logout */}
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

      {/* CONTEÚDO PRINCIPAL */}
      <main className={styles.mainContent}>

        {/* Cabeçalho com título e data */}
        <header className={styles.header}>
          <h1>Cadastrar Alunos</h1>
          <div className={styles.dateDisplay}>
            <CalendarDays size={18} />
            {formatarDataPorExtenso()}
          </div>
        </header>

        {/* FORMULÁRIO DE CADASTRO */}
        <section className={styles.formSection}>
          <form onSubmit={handleSubmitCadastro}>
            <div className={styles.formGrid}>

              {/* CPF */}
              <div className={styles.formFullWidth}>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>CPF</label>
                <input
                  type="text"
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={handleCpfChange}
                  required
                  style={{ width: "100%", padding: "0.6rem 1rem", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1rem" }}
                />
              </div>

              {/* Nome */}
              <div className={styles.formFullWidth}>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>Nome Completo</label>
                <input
                  type="text"
                  name="nome"
                  value={formData.nome}
                  onChange={handleFormChange}
                  required
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc" }}
                />
              </div>

              {/* E-mail */}
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>E-mail</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc" }}
                />
              </div>

              {/* Idade */}
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>Idade</label>
                <input
                  type="number"
                  name="idade"
                  value={formData.idade}
                  onChange={handleFormChange}
                  required
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc" }}
                />
              </div>

              {/* Plano */}
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>Plano</label>
                <select
                  name="id_plano"
                  value={formData.id_plano}
                  onChange={handleFormChange}
                  required
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1rem" }}
                >
                  <option value="">Selecione um plano...</option>
                  <option value="1">Plano Básico</option>
                  <option value="2">Plano Intermediário</option>
                  <option value="3">Plano Premium</option>
                </select>
              </div>

              {/* Já Treinou */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <input
                  type="checkbox"
                  id="ja_treinou"
                  name="ja_treinou"
                  checked={formData.ja_treinou}
                  onChange={handleFormChange}
                  style={{ width: "18px", height: "18px", cursor: "pointer" }}
                />
                <label htmlFor="ja_treinou" style={{ fontSize: "0.9rem", cursor: "pointer", fontWeight: 500 }}>
                  Já possui experiência com treinos?
                </label>
              </div>

              {/* Feedback */}
              {mensagemFeedback.texto && (
                <div className={styles.formFullWidth} style={{
                  padding: "0.75rem",
                  borderRadius: "6px",
                  fontSize: "0.9rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: mensagemFeedback.tipo === "erro" ? "#fef2f2" : "#ecfdf5",
                  color: mensagemFeedback.tipo === "erro" ? "var(--red, #ef4444)" : "var(--green, #10b981)",
                  border: `1px solid ${mensagemFeedback.tipo === "erro" ? "#fee2e2" : "#d1fae5"}`
                }}>
                  {mensagemFeedback.tipo === "erro" ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
                  {mensagemFeedback.texto}
                </div>
              )}

              {/* Botão */}
              <div className={styles.formFullWidth}>
                <button
                  type="submit"
                  disabled={loadingCadastro}
                  style={{
                    width: "100%",
                    padding: "0.8rem",
                    backgroundColor: "var(--green, #10b981)",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    fontWeight: 600,
                    cursor: "pointer",
                    opacity: loadingCadastro ? 0.7 : 1,
                    fontSize: "1rem"
                  }}
                >
                  {loadingCadastro ? "Cadastrando..." : "Concluir Cadastro"}
                </button>
              </div>

            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default Cadastrar;