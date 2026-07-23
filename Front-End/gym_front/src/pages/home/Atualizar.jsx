import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { umAluno } from '../../api/umAluno'
import { atualizarAluno } from '../../api/atualizarAluno'
import styles from "../../Style/home.module.css"

const Atualizar = () => {
    const [item, setItem] = useState({
        id: "",
        nome: "",
        email: "",
        idade: "",
        ja_treinou: false
    })

    const [carregando, setCarregando] = useState(true)
    const [salvando, setSalvando] = useState(false)
    const [erro, setErro] = useState(null)
    const [mensagem, setMensagem] = useState("")

    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        const sessao = JSON.parse(localStorage.getItem("user_session"))

        if (sessao?.visualizacao !== "admin") {
            navigate("/alunos", { replace: true })
            return
        }

        const buscarDados = async () => {
            try {
                const dados = await umAluno(id)
                setItem(dados)
            } catch (erro) {
                setErro(erro.message)
            } finally {
                setCarregando(false)
            }
        }

        if (id) {
            buscarDados()
        } else {
            setCarregando(false)
            setErro("Aluno não encontrado.")
        }
    }, [id, navigate])

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setItem((dadosAnteriores) => ({
            ...dadosAnteriores,
            [name]: type === "checkbox" ? checked : value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setSalvando(true)
        setMensagem("")
        setErro(null)

        try {
            const dados = {
                id: item.id,
                nome: item.nome,
                idade: Number(item.idade),
                email: item.email,
                ja_treinou: item.ja_treinou
            }

            const resposta = await atualizarAluno(dados)

            setItem(resposta)
            setMensagem("Informações do aluno atualizadas com sucesso!")

            setTimeout(() => {
                navigate("/alunos")
            }, 1000)
        } catch (erro) {
            setErro(erro.message)
        } finally {
            setSalvando(false)
        }
    }

    return (
        <div className={styles.container}>
            <main className={styles.mainContent}>
                <header className={styles.header}>
                    <h1 style={{ textAlign: "center", width: "100%" }}>
                        Atualizar informações do aluno
                    </h1>
                </header>

                <section className={styles.formSection}>
                    <form onSubmit={handleSubmit}>
                        <div className={styles.formGrid}>

                            <div className={styles.formFullWidth}>
                                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>
                                    Nome Completo
                                </label>

                                <div style={{ position: "relative" }}>
                                    <input type="text" id="nome" name="nome" value={item.nome} onChange={handleChange} required disabled={carregando || salvando} style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc", opacity: carregando ? 0.6 : 1 }} />

                                    {carregando && (
                                        <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "0.8rem", color: "#888" }}>
                                            Carregando...
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>
                                    E-mail
                                </label>

                                <input type="email" id="email" name="email" value={item.email} onChange={handleChange} required disabled={carregando || salvando} style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc", opacity: carregando ? 0.6 : 1 }} />
                            </div>

                            <div>
                                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--text-muted)" }}>
                                    Idade
                                </label>

                                <input type="number" id="idade" name="idade" value={item.idade} onChange={handleChange} required disabled={carregando || salvando} style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #ccc", opacity: carregando ? 0.6 : 1 }} />
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <input type="checkbox" id="ja_treinou" name="ja_treinou" checked={item.ja_treinou} onChange={handleChange} disabled={carregando || salvando} style={{ width: "18px", height: "18px", cursor: "pointer" }} />

                                <label htmlFor="ja_treinou" style={{ fontSize: "0.9rem", cursor: "pointer", fontWeight: 500 }}>
                                    Já possui experiência com treinos?
                                </label>
                            </div>

                            {mensagem && (
                                <div className={styles.formFullWidth} style={{ padding: "0.75rem", borderRadius: "6px", fontSize: "0.9rem", textAlign: "center", backgroundColor: "#ecfdf5", color: "var(--green, #10b981)", border: "1px solid #d1fae5" }}>
                                    {mensagem}
                                </div>
                            )}

                            {erro && (
                                <div className={styles.formFullWidth} style={{ padding: "0.75rem", borderRadius: "6px", fontSize: "0.9rem", textAlign: "center", backgroundColor: "#fef2f2", color: "var(--red, #ef4444)", border: "1px solid #fee2e2" }}>
                                    {erro}
                                </div>
                            )}

                            <div className={styles.formFullWidth}>
                                <button type="submit" disabled={carregando || salvando} style={{ width: "100%", padding: "0.8rem", backgroundColor: "var(--blue, #3b82f6)", color: "#fff", border: "none", borderRadius: "6px", fontWeight: 600, cursor: carregando || salvando ? "not-allowed" : "pointer", opacity: carregando || salvando ? 0.7 : 1, fontSize: "1rem" }}>
                                    {salvando ? "Salvando..." : carregando ? "Carregando dados..." : "Salvar alterações"}
                                </button>
                            </div>

                        </div>
                    </form>
                </section>
            </main>
        </div>
    )
}

export default Atualizar
