import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUsuario } from "../../api/authService";
import styles from "../../Style/Login.module.css";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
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
          <h1>Gym Control</h1>
          <p>Sistema de Gerenciamento de Academia</p>
        </header>

        <main className={styles['login-card']}>
          <h2>Login</h2>
          
          <form onSubmit={handleLogin}>
            <label className={styles.label}>e-mail</label>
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
            <input 
              className={styles.input} 
              type="password" 
              placeholder="Sua senha" 
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              disabled={loading}
              required
            />

            <br />
            {erro && <div className={styles.errorMessage}>{erro}</div>}

            <button 
              type="submit" 
              className={styles.button} 
              disabled={loading}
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