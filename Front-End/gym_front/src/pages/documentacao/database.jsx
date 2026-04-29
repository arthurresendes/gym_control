import styles from "../../Style/Documentacao.module.css";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";

function Database() {
    return (
        <main>
            <Navbar />
            <h1 className={styles.titulo}>Documentação Database</h1>
        </main>
    );
}

export default Database;