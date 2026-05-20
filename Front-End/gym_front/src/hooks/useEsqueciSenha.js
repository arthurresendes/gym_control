import { useState } from "react";
import { checkEmail, checkCodigo, alterarSenha } from "../api/esqueciSenha";

export const useEsqueciSenha = () => {
    const [etapa, setEtapa] = useState("email"); // "email" | "codigo" | "senha"
    const [email, setEmail] = useState("");
    const [codigo, setCodigo] = useState("");
    const [novaSenha, setNovaSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [loading, setLoading] = useState(false);
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    const handleCheckEmail = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErro("");
        try {
            await checkEmail(email);
            setSucesso(`Código enviado para ${email}`);
            setEtapa("codigo");
        } catch (err) {
            setErro(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCheckCodigo = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErro("");
        try {
            await checkCodigo(email, codigo);
            setSucesso("Código validado com sucesso!");
            setEtapa("senha");
        } catch (err) {
            setErro(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAlterarSenha = async (e) => {
        e.preventDefault();
        if (novaSenha !== confirmarSenha) {
            setErro("As senhas não coincidem.");
            return;
        }
        setLoading(true);
        setErro("");
        try {
            await alterarSenha(email, codigo, novaSenha, confirmarSenha);
            setSucesso("Senha alterada com sucesso! Redirecionando...");
            setTimeout(() => window.location.href = "/", 2000);
        } catch (err) {
            setErro(err.message);
        } finally {
            setLoading(false);
        }
    };

    return {
        etapa, email, setEmail, codigo, setCodigo,
        novaSenha, setNovaSenha, confirmarSenha, setConfirmarSenha,
        loading, erro, sucesso,
        handleCheckEmail, handleCheckCodigo, handleAlterarSenha
    };
};