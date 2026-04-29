import styles from "../../Style/Documentacao.module.css";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";

function Back() {
    return (
        <main>
            <Navbar />
            <h1 className={styles.titulo}>Documentação Back-end</h1>
        </main>
    );
}

export default Back;