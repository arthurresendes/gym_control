import styles from "../../Style/Login.module.css";

function Login() {
  return (
    <div className={styles.wrapper}>
      <div className={styles['login-container']}>
        <header className={styles.header}>
          <h1>Gym Control</h1>
          <p>Sistema de Gerenciamento de Academia</p>
        </header>

        <main className={styles['login-card']}>
          <h2>Login</h2>
          
          <label className={styles.label}>e-mail</label>
          <input className={styles.input} type="email" placeholder="Seu email" />

          <label className={styles.label}>Senha</label>
          <input className={styles.input} type="password" placeholder="Sua senha" />

          <button className={styles.button}>Entrar</button>
        </main>
      </div>
    </div>
  );
}

export default Login;
