import styles from '../Style/NotFound.module.css'

const NotFound = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.card}>
                <h1>Página não encontrada!</h1>
                <p>Faça o login e navegue pelo menu lateral.</p>
                <a href="/" className={styles.voltar}>Voltar para o login</a>
            </div>
        </div>
    )
}

export default NotFound