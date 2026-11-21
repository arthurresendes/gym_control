import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "../../Style/home.module.css";
import { useAuth } from "../../hooks/useAuth";
import { useCadastroForm } from "../../hooks/useCadastroForm";
import { useCadastroFuncionario } from "../../hooks/useCadastroFuncionario";
import { CameraCaptura } from "../../components/CameraCaptura";
import { formatarDataPorExtenso } from "../../utils/dateUtils";
import {
  LayoutDashboard, Users, Wrench, LogOut, CalendarDays,
  UserPlus, CheckCircle2, AlertTriangle
} from "lucide-react";
import logo from "../../assets/logo_gymControl.png";

function Cadastrar() {
  const { user, logout } = useAuth();
  const [aba, setAba] = useState("aluno");
  const aluno = useCadastroForm();
  const funcionario = useCadastroFuncionario();

  const checkAcess = JSON.parse(localStorage.getItem("user_session"))?.visualizacao;

  return (
    <div className={styles.container}>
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
            <NavLink to="/alunos" className={styles.navLink}>
              <Users size={20} />Alunos
            </NavLink>
            <NavLink to="/cadastro" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}>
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
          <h1>Cadastrar</h1>
          <div className={styles.dateDisplay}>
            <CalendarDays size={18} />
            {formatarDataPorExtenso()}
          </div>
        </header>

        <section className={styles.formSection}>

          {/* ABAS */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "1.5rem" }}>
            <button type="button" onClick={() => setAba("aluno")} style={{
              padding: "0.5rem 1.2rem", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "0.9rem",
              backgroundColor: aba === "aluno" ? "var(--blue)" : "#f1f5f9",
              color: aba === "aluno" ? "#fff" : "var(--text-sub)"
            }}>
              Aluno
            </button>
            {checkAcess === "admin" && (
              <button type="button" onClick={() => setAba("funcionario")} style={{
                padding: "0.5rem 1.2rem", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "0.9rem",
                backgroundColor: aba === "funcionario" ? "var(--blue)" : "#f1f5f9",
                color: aba === "funcionario" ? "#fff" : "var(--text-sub)"
              }}>
                Funcionário
              </button>
            )}
          </div>

          {/* FORM ALUNO */}
          {aba === "aluno" && (
            <form onSubmit={aluno.handleSubmitCadastro}>
              <div className={styles.formGrid}>

                <div className={styles.formFullWidth}>
                  <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>Nome Completo</label>
                  <input type="text" name="nome" value={aluno.formData.nome} onChange={aluno.handleFormChange} required
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc" }} />
                </div>

                <div className={styles.formFullWidth}>
                  <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>CPF</label>
                  <input type="text" placeholder="000.000.000-00" value={aluno.cpf} onChange={aluno.handleCpfChange} required
                    style={{ width: "100%", padding: "0.6rem 1rem", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1rem" }} />
                </div>

                <div>
                  <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>E-mail</label>
                  <input type="email" name="email" value={aluno.formData.email} onChange={aluno.handleFormChange} required
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc" }} />
                </div>

                <div>
                  <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>Idade</label>
                  <input type="number" name="idade" value={aluno.formData.idade} onChange={aluno.handleFormChange} required
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc" }} />
                </div>

                <div>
                  <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>Plano</label>
                  <select name="id_plano" value={aluno.formData.id_plano} onChange={aluno.handleFormChange} required
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1rem" }}>
                    <option value="">Selecione um plano...</option>
                    <option value="1">Plano Básico</option>
                    <option value="2">Plano Platina</option>
                    <option value="3">Plano Gold</option>
                  </select>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <input type="checkbox" id="ja_treinou" name="ja_treinou" checked={aluno.formData.ja_treinou} onChange={aluno.handleFormChange}
                    style={{ width: "18px", height: "18px", cursor: "pointer" }} />
                  <label htmlFor="ja_treinou" style={{ fontSize: "0.9rem", cursor: "pointer", fontWeight: 500 }}>
                    Já possui experiência com treinos?
                  </label>
                </div>

                {/* Câmera aluno */}
                <div className={styles.formFullWidth} style={{ display: "flex", justifyContent: "center", marginBottom: "0.5rem" }}>
                  <CameraCaptura
                    foto={aluno.camera.foto}
                    cameraAberta={aluno.camera.cameraAberta}
                    videoRef={aluno.camera.videoRef}
                    abrirCamera={aluno.camera.abrirCamera}
                    fecharCamera={aluno.camera.fecharCamera}
                    tirarFoto={aluno.camera.tirarFoto}
                    limparFoto={aluno.camera.limparFoto}
                  />
                </div>

                {aluno.mensagemFeedback.texto && (
                  <div className={styles.formFullWidth} style={{
                    padding: "0.75rem", borderRadius: "6px", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "8px",
                    backgroundColor: aluno.mensagemFeedback.tipo === "erro" ? "#fef2f2" : "#ecfdf5",
                    color: aluno.mensagemFeedback.tipo === "erro" ? "var(--red, #ef4444)" : "var(--green, #10b981)",
                    border: `1px solid ${aluno.mensagemFeedback.tipo === "erro" ? "#fee2e2" : "#d1fae5"}`
                  }}>
                    {aluno.mensagemFeedback.tipo === "erro" ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
                    {aluno.mensagemFeedback.texto}
                  </div>
                )}

                <div className={styles.formFullWidth}>
                  <button type="submit" disabled={aluno.loadingCadastro} style={{
                    width: "100%", padding: "0.8rem", backgroundColor: "var(--blue, #3b82f6)", color: "#fff",
                    border: "none", borderRadius: "6px", fontWeight: 600, cursor: "pointer",
                    opacity: aluno.loadingCadastro ? 0.7 : 1, fontSize: "1rem"
                  }}>
                    {aluno.loadingCadastro ? "Cadastrando..." : "Concluir Cadastro"}
                  </button>
                </div>

              </div>
            </form>
          )}

          {/* FORM FUNCIONÁRIO */}
          {aba === "funcionario" && (
            <form onSubmit={funcionario.handleSubmitCadastro}>
              <div className={styles.formGrid}>

                <div className={styles.formFullWidth}>
                  <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>E-mail</label>
                  <input type="email" name="email" value={funcionario.formData.email} onChange={funcionario.handleFormChange} required
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc" }} />
                </div>

                <div className={styles.formFullWidth}>
                  <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>Senha</label>
                  <input type="password" name="senha" value={funcionario.formData.senha} onChange={funcionario.handleFormChange} required
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc" }} />
                </div>

                <div className={styles.formFullWidth}>
                  <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>Tipo de Acesso</label>
                  <select name="tipo_visualizacao" value={funcionario.formData.tipo_visualizacao} onChange={funcionario.handleFormChange} required
                    style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1rem" }}>
                    <option value="">Selecione...</option>
                    <option value="admin">Admin</option>
                    <option value="basic">Básico</option>
                  </select>
                </div>

                {/* Câmera funcionário */}
                <div className={styles.formFullWidth} style={{ display: "flex", justifyContent: "center", marginBottom: "0.5rem" }}>
                  <CameraCaptura
                    foto={funcionario.camera.foto}
                    cameraAberta={funcionario.camera.cameraAberta}
                    videoRef={funcionario.camera.videoRef}
                    abrirCamera={funcionario.camera.abrirCamera}
                    fecharCamera={funcionario.camera.fecharCamera}
                    tirarFoto={funcionario.camera.tirarFoto}
                    limparFoto={funcionario.camera.limparFoto}
                  />
                </div>

                {funcionario.mensagemFeedback.texto && (
                  <div className={styles.formFullWidth} style={{
                    padding: "0.75rem", borderRadius: "6px", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "8px",
                    backgroundColor: funcionario.mensagemFeedback.tipo === "erro" ? "#fef2f2" : "#ecfdf5",
                    color: funcionario.mensagemFeedback.tipo === "erro" ? "var(--red, #ef4444)" : "var(--green, #10b981)",
                    border: `1px solid ${funcionario.mensagemFeedback.tipo === "erro" ? "#fee2e2" : "#d1fae5"}`
                  }}>
                    {funcionario.mensagemFeedback.tipo === "erro" ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
                    {funcionario.mensagemFeedback.texto}
                  </div>
                )}

                <div className={styles.formFullWidth}>
                  <button type="submit" disabled={funcionario.loadingCadastro} style={{
                    width: "100%", padding: "0.8rem", backgroundColor: "var(--blue, #3b82f6)", color: "#fff",
                    border: "none", borderRadius: "6px", fontWeight: 600, cursor: "pointer",
                    opacity: funcionario.loadingCadastro ? 0.7 : 1, fontSize: "1rem"
                  }}>
                    {funcionario.loadingCadastro ? "Cadastrando..." : "Concluir Cadastro"}
                  </button>
                </div>

              </div>
            </form>
          )}

        </section>
      </main>
    </div>
  );
}

export default Cadastrar;