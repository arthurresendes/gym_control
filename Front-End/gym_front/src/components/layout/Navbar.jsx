import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "../../Style/Documentacao.module.css";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>

                <div className={styles.logo}>
                    <Link to="/" className={styles.linkLogo}>GymControl</Link>
                </div>

                <button
                    className={styles.menuBtn}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? "Fechar" : "Menu"}
                </button>

                <ul className={`${styles.navLinks} ${isOpen ? styles.active : ""}`}>
                    <li><Link to="/docs">Docs Geral</Link></li>
                    <li><Link to="/docs/front">Front-End</Link></li>
                    <li><Link to="/docs/back">Back-End</Link></li>
                    <li><Link to="/docs/database">Banco de Dados</Link></li>
                </ul>

            </div>
        </nav>
    );
}

export default Navbar;