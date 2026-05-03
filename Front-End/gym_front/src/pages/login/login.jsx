import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../../Style/Login.module.css";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); 
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', senha);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/v1/funcionario/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData,
      });

      if (response.ok) {
    const data = await response.json();
    
    
    const agora = new Date().getTime();
    const oitoHorasEmMs = 8 * 60 * 60 * 1000; 
    
    const sessao = {
        token: data.access_token || data.token,
        expiraEm: agora + oitoHorasEmMs
    };

    localStorage.setItem("user_session", JSON.stringify(sessao));
    navigate("/home");
  }     else {
        alert("E-mail ou senha inválidos");
      }
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      alert("Ocorreu um erro ao conectar com o servidor.");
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
          
          <form onSubmit={handleLogin}> {}
            <label className={styles.label}>e-mail</label>
            <input 
              className={styles.input} 
              type="email" 
              placeholder="Seu email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label className={styles.label}>Senha</label>
            <input 
              className={styles.input} 
              type="password" 
              placeholder="Sua senha" 
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />

            <button type="submit" className={styles.button}>Entrar</button>
          </form>
        </main>
      </div>
    </div>
  );
}

export default Login;