import styles from "../../Style/Documentacao.module.css";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";

function Front() {
    return (
        <main>
            <Navbar />
            <h1 className={styles.titulo}>Documentação Front-end</h1>
        </main>
    );
}

export default Front;