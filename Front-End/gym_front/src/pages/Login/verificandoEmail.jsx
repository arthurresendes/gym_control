import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import styles from "../../Style/EsqueciSenha.module.css";
import { useEsqueciSenha } from "../../hooks/useEsqueciSenha";

function CheckEmail() {
    const {
        etapa, email, setEmail, codigo, setCodigo,
        novaSenha, setNovaSenha, confirmarSenha, setConfirmarSenha,
        loading, erro, sucesso,
        handleCheckEmail, handleCheckCodigo, handleAlterarSenha
    } = useEsqueciSenha();

    const [showSenha, setShowSenha] = useState(false);
    const [showConfirmar, setShowConfirmar] = useState(false);

    return (
        <div className={styles.wrapper}>
            <div className={styles.card}>

                <div className={styles.header}>
                    <h1>Gym Control</h1>
                    <p>
                        {etapa === "email" && "Informe seu e-mail para recuperar a senha"}
                        {etapa === "codigo" && "Digite o código enviado para seu e-mail"}
                        {etapa === "senha" && "Crie sua nova senha"}
                    </p>
                </div>

                {/* ETAPA 1 — EMAIL */}
                {etapa === "email" && (
                    <form onSubmit={handleCheckEmail}>
                        <label className={styles.label}>E-mail</label>
                        <input
                            className={styles.input}
                            type="email"
                            placeholder="seu@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={loading}
                        />
                        {erro && <div className={styles.erro}>{erro}</div>}
                        {sucesso && <div className={styles.sucesso}>{sucesso}</div>}
                        <button className={styles.button} type="submit" disabled={loading}>
                            {loading ? "Enviando..." : "Enviar Código"}
                        </button>
                        <Link to="/" className={styles.voltar}>Voltar ao login</Link>
                    </form>
                )}

                {/* ETAPA 2 — CÓDIGO */}
                {etapa === "codigo" && (
                    <form onSubmit={handleCheckCodigo}>
                        <label className={styles.label}>Código de verificação</label>
                        <div className={styles.codigoWrapper}>
                            <input
                                type="text"
                                placeholder="000000"
                                value={codigo}
                                onChange={(e) => setCodigo(e.target.value)}
                                maxLength={6}
                                required
                                disabled={loading}
                            />
                        </div>
                        {erro && <div className={styles.erro}>{erro}</div>}
                        {sucesso && <div className={styles.sucesso}>{sucesso}</div>}
                        <button className={styles.button} type="submit" disabled={loading}>
                            {loading ? "Verificando..." : "Verificar Código"}
                        </button>
                        <span className={styles.voltar} onClick={() => window.location.reload()}>
                            Reenviar código
                        </span>
                    </form>
                )}

                {/* ETAPA 3 — NOVA SENHA */}
                {etapa === "senha" && (
                    <form onSubmit={handleAlterarSenha}>
                        <label className={styles.label}>Nova senha</label>
                        <div style={{ position: "relative" }}>
                            <input
                                className={styles.input}
                                type={showSenha ? "text" : "password"}
                                placeholder="Nova senha"
                                value={novaSenha}
                                onChange={(e) => setNovaSenha(e.target.value)}
                                required
                                disabled={loading}
                                style={{ paddingRight: "40px" }}
                            />
                            <button type="button" onClick={() => setShowSenha(!showSenha)} style={{
                                position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)",
                                background: "none", border: "none", cursor: "pointer", color: "var(--muted)", display: "flex", alignItems: "center"
                            }}>
                                {showSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        <label className={styles.label}>Confirmar senha</label>
                        <div style={{ position: "relative" }}>
                            <input
                                className={styles.input}
                                type={showConfirmar ? "text" : "password"}
                                placeholder="Confirmar senha"
                                value={confirmarSenha}
                                onChange={(e) => setConfirmarSenha(e.target.value)}
                                required
                                disabled={loading}
                                style={{ paddingRight: "40px" }}
                            />
                            <button type="button" onClick={() => setShowConfirmar(!showConfirmar)} style={{
                                position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)",
                                background: "none", border: "none", cursor: "pointer", color: "var(--muted)", display: "flex", alignItems: "center"
                            }}>
                                {showConfirmar ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        {erro && <div className={styles.erro}>{erro}</div>}
                        {sucesso && <div className={styles.sucesso}>{sucesso}</div>}
                        <button className={styles.button} type="submit" disabled={loading}>
                            {loading ? "Salvando..." : "Salvar Nova Senha"}
                        </button>
                    </form>
                )}

            </div>
        </div>
    );
}

export default CheckEmail;