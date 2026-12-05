import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUsuario } from "../../api/authService";
import styles from "../../Style/Login.module.css";
import { Eye, EyeOff } from 'lucide-react';
import logo from "../../assets/logo_gymControl.png";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [showSenha, setShowSenha] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErro("");

    try {
      await loginUsuario(email, senha);
      navigate("/home");
    } catch (error) {
      console.error("Erro no login:", error.message);

      if (error.message === "Falha na autenticação") {
        setErro("E-mail ou senha incorretos.");
      } else {
        setErro("Erro ao conectar verifique o email e senha.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles['login-container']}>
        <header className={styles.header}>
          <img src={logo} alt="Logo Gym Control" width={'80px'} style={{ borderRadius: '5px', display: 'block', margin: '0 auto' }} />
          <p style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '11px', color: '#FFFFFF' }}><span style={{ fontSize: '20px', fontWeight: 'bolder' }}>Gym Control</span> - Sistema de Gerenciamento de Academia</p>
          <p style={{ fontWeight: 'bold' }}>Login: user01.gymcontrol@gmail.com</p>
          <p style={{ fontWeight: 'bold' }}>Senha: 12345678910</p>
        </header>

        <main className={styles['login-card']}>
          <h2 style={{ textAlign: 'center', fontSize: '25px', fontFamily: 'inherit', fontWeight: 'bolder' }}>Faça o seu login</h2>
          <form onSubmit={handleLogin}>
            <label className={styles.label}>E-mail</label>
            <input
              className={styles.input}
              type="email"
              placeholder="Seu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />

            <label className={styles.label}>Senha</label>
            <div style={{ position: 'relative', width: '100%' }}>
              <input
                className={styles.input}
                type={showSenha ? 'text' : 'password'}
                placeholder="Sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                disabled={loading}
                style={{ width: '100%', paddingRight: '40px', margin: 0 }}
                required
              />
              <button
                type="button"
                onClick={() => setShowSenha(!showSenha)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'var(--muted)',
                  height: '100%'
                }}
              >
                {showSenha ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <a href="login/verificar_email" className={styles.forgotPassword}>Esqueceu a senha ?</a>
            {erro && <div className={styles.errorMessage}>{erro}</div>}

            <button
              type="submit"
              className={styles.button}
              disabled={loading}
              style={{ marginTop: '20px' }}
            >
              {loading ? "Carregando..." : "Entrar"}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}

export default Login;