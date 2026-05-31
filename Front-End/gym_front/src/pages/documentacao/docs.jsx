import styles from "../../Style/Documentacao.module.css";
import { Link } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";

function Documentacao() {
  return (
    <main>
      <Navbar />
      <h1 className={styles.titulo}>Documentação</h1>
      <p>Esse projeto foi criado a fins de ajudar a organização de alunos, maquinas e trazer valores ao produto, além de seu cadastro funcional tanto para aluno quanto para funcionario</p>
      <h2>Sub-documentações</h2>
      <ul>
        <li>Front-end</li>
        <li>Back-end</li>
        <li>Banco de dados</li>
      </ul>

      <p>Onde em cada arquivo entra em detalhe de cada topico, de como foi criado e como esta funcionando hoje em dia.</p>
    </main>
  );
}

export default Documentacao;