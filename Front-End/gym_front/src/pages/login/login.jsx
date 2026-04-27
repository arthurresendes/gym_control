function Login() {
  return (
    <div className="login-container">
      <header className="header">
        <h1>Gym Control</h1>
        <p>Sistema de Gerenciamento de Academia</p>
      </header>

      <main className="login-card">
        <h2>Login</h2>
        
        <label>e-mail</label>
        <input type="email" placeholder="Seu email" />

        <label className="direção">Senha</label>
        <input type="password" placeholder="Sua senha" />

        <button>Entrar</button>
      </main>
    </div>
  );
}

export default Login;