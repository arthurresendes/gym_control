import { useState } from "react";
import { BuscaAluno } from "./BuscaAluno";

export const BuscaAlunoProvider = ({ children }) => {
    const [busca, setBusca] = useState("");

    return (
        <BuscaAluno.Provider value={{ busca, setBusca }}>
            {children}
        </BuscaAluno.Provider>
    )
}