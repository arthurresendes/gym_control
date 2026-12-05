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
          <div className={styles.tabs}>
            <button type="button" onClick={() => setAba("aluno")} className={`${styles.tab} ${aba === "aluno" ? styles.tabActive : ""}`}>
              Aluno
            </button>
            {checkAcess === "admin" && (
              <button type="button" onClick={() => setAba("funcionario")} className={`${styles.tab} ${aba === "funcionario" ? styles.tabActive : ""}`}>
                Funcionário
              </button>
            )}
          </div>

          {/* FORM ALUNO */}
          {aba === "aluno" && (
            <form onSubmit={aluno.handleSubmitCadastro}>
              <div className={styles.formGrid}>

                <div className={styles.formFullWidth}>
                  <label className={styles.label}>Nome Completo</label>
                  <input type="text" name="nome" value={aluno.formData.nome} onChange={aluno.handleFormChange} required
                    className={styles.input} />
                </div>

                <div className={styles.formFullWidth}>
                  <label className={styles.label}>CPF</label>
                  <input type="text" placeholder="000.000.000-00" value={aluno.cpf} onChange={aluno.handleCpfChange} required
                    className={styles.input} />
                </div>

                <div>
                  <label className={styles.label}>E-mail</label>
                  <input type="email" name="email" value={aluno.formData.email} onChange={aluno.handleFormChange} required
                    className={styles.input} />
                </div>

                <div>
                  <label className={styles.label}>Idade</label>
                  <input type="number" name="idade" value={aluno.formData.idade} onChange={aluno.handleFormChange} required
                    className={styles.input} />
                </div>

                <div>
                  <label className={styles.label}>Plano</label>
                  <select name="id_plano" value={aluno.formData.id_plano} onChange={aluno.handleFormChange} required
                    className={styles.input}>
                    <option value="">Selecione um plano...</option>
                    <option value="1">Plano Básico</option>
                    <option value="2">Plano Platina</option>
                    <option value="3">Plano Gold</option>
                  </select>
                </div>

                <div className={styles.checkRow}>
                  <input type="checkbox" id="ja_treinou" name="ja_treinou" checked={aluno.formData.ja_treinou} onChange={aluno.handleFormChange}
                    className={styles.checkbox} />
                  <label htmlFor="ja_treinou" className={styles.checkLabel}>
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
                  <div className={`${styles.formFullWidth} ${styles.alert} ${aluno.mensagemFeedback.tipo === "erro" ? styles.alertError : styles.alertSuccess}`}>
                    {aluno.mensagemFeedback.tipo === "erro" ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
                    {aluno.mensagemFeedback.texto}
                  </div>
                )}

                <div className={styles.formFullWidth}>
                  <button type="submit" disabled={aluno.loadingCadastro} className={styles.btnPrimary}>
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
                  <label className={styles.label}>E-mail</label>
                  <input type="email" name="email" value={funcionario.formData.email} onChange={funcionario.handleFormChange} required
                    className={styles.input} />
                </div>

                <div className={styles.formFullWidth}>
                  <label className={styles.label}>Senha</label>
                  <input type="password" name="senha" value={funcionario.formData.senha} onChange={funcionario.handleFormChange} required
                    className={styles.input} />
                </div>

                <div className={styles.formFullWidth}>
                  <label className={styles.label}>Tipo de Acesso</label>
                  <select name="tipo_visualizacao" value={funcionario.formData.tipo_visualizacao} onChange={funcionario.handleFormChange} required
                    className={styles.input}>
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
                  <div className={`${styles.formFullWidth} ${styles.alert} ${funcionario.mensagemFeedback.tipo === "erro" ? styles.alertError : styles.alertSuccess}`}>
                    {funcionario.mensagemFeedback.tipo === "erro" ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
                    {funcionario.mensagemFeedback.texto}
                  </div>
                )}

                <div className={styles.formFullWidth}>
                  <button type="submit" disabled={funcionario.loadingCadastro} className={styles.btnPrimary}>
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