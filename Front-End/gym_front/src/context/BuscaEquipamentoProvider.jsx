import { useState } from "react";
import { BuscaEquipamento } from "./BuscaEquipamento";

export const BuscaEquipamentoProvider = ({ children }) => {
    const [busca, setBusca] = useState("");

    return (
        <BuscaEquipamento.Provider value={{ busca, setBusca }}>
            {children}
        </BuscaEquipamento.Provider>
    )
}