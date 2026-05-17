import { useState } from "react";
import { cadastrarAluno } from "../api/cadastrarAluno";
import { useCamera } from "./useCamera";
import { uploadFoto } from "../api/uploadFoto";

const FORM_INICIAL = { nome: "", email: "", idade: "", ja_treinou: false, id_plano: "" };

const aplicarMascaraCPF = (value) => {
    const n = value.replace(/\D/g, "");
    if (n.length <= 3) return n;
    if (n.length <= 6) return `${n.slice(0, 3)}.${n.slice(3)}`;
    if (n.length <= 9) return `${n.slice(0, 3)}.${n.slice(3, 6)}.${n.slice(6)}`;
    return `${n.slice(0, 3)}.${n.slice(3, 6)}.${n.slice(6, 9)}-${n.slice(9, 11)}`;
};

export const useCadastroForm = () => {
    const [cpf, setCpf] = useState("");
    const [formData, setFormData] = useState(FORM_INICIAL);
    const [loadingCadastro, setLoadingCadastro] = useState(false);
    const [mensagemFeedback, setMensagemFeedback] = useState({ tipo: "", texto: "" });
    const camera = useCamera();

    const handleCpfChange = (e) => {
        setCpf(aplicarMascaraCPF(e.target.value));
        setMensagemFeedback({ tipo: "", texto: "" });
    };

    const handleFormChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    };

    const handleSubmitCadastro = async (e) => {
        e.preventDefault();
        const cpfLimpo = cpf.replace(/\D/g, "");
        if (cpfLimpo.length !== 11) {
            setMensagemFeedback({ tipo: "erro", texto: "Por favor, preencha o CPF completo." });
            return;
        }
        setLoadingCadastro(true);
        setMensagemFeedback({ tipo: "", texto: "" });
        try {
            const payload = {
                nome: formData.nome,
                email: formData.email,
                cpf: cpfLimpo,
                idade: parseInt(formData.idade) || 0,
                ja_treinou: formData.ja_treinou,
                id_plano: parseInt(formData.id_plano) || 0
            };
            const novoAluno = await cadastrarAluno(payload);

            if (camera.foto && novoAluno?.id) {
                await uploadFoto("aluno", novoAluno.id, camera.foto);
            }

            setMensagemFeedback({ tipo: "sucesso", texto: "Cliente cadastrado com sucesso!" });
            setCpf("");
            setFormData(FORM_INICIAL);
            camera.limparFoto();
        } catch (error) {
            setMensagemFeedback({ tipo: "erro", texto: error.message });
        } finally {
            setLoadingCadastro(false);
        }
    };

    return { cpf, formData, loadingCadastro, mensagemFeedback, handleCpfChange, handleFormChange, handleSubmitCadastro, camera };
};