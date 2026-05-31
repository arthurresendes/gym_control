import { useState } from "react";
import { cadastrarFuncionario } from "../api/cadastrarFuncionario";
import { useCamera } from "./useCamera";
import { uploadFoto } from "../api/uploadFoto";

const FORM_INICIAL = { email: "", senha: "", tipo_visualizacao: "" };

export const useCadastroFuncionario = () => {
    const [formData, setFormData] = useState(FORM_INICIAL);
    const [loadingCadastro, setLoadingCadastro] = useState(false);
    const [mensagemFeedback, setMensagemFeedback] = useState({ tipo: "", texto: "" });
    const camera = useCamera();

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmitCadastro = async (e) => {
        e.preventDefault();
        setLoadingCadastro(true);
        setMensagemFeedback({ tipo: "", texto: "" });
        try {
            const novoFuncionario = await cadastrarFuncionario(formData);

            if (camera.foto && novoFuncionario?.id) {
                await uploadFoto("funcionario", novoFuncionario.id, camera.foto);
            }

            setMensagemFeedback({ tipo: "sucesso", texto: "Funcionário cadastrado com sucesso!" });
            setFormData(FORM_INICIAL);
            camera.limparFoto();
        } catch (error) {
            setMensagemFeedback({ tipo: "erro", texto: error.message });
        } finally {
            setLoadingCadastro(false);
        }
    };

    return { formData, loadingCadastro, mensagemFeedback, handleFormChange, handleSubmitCadastro, camera };
};