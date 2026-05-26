import { useState, useEffect, useCallback } from "react";
import { buscarEquipamentos, solicitarManutencao, atualizarStatusAtivo } from "../api/manutencaoApi";

export function useManutencao() {
    const [equipamentos,    setEquipamentos]    = useState([]);
    const [carregando,      setCarregando]      = useState(true);
    const [erro,            setErro]            = useState(null);
    const [loadingStatusId, setLoadingStatusId] = useState(null);

    const fetchEquipamentos = useCallback(async () => {
        setCarregando(true);
        setErro(null);
        try {
            const data = await buscarEquipamentos();
            setEquipamentos(data);
        } catch (e) {
            setErro("Não foi possível carregar os equipamentos.");
            console.error(e);
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => { fetchEquipamentos(); }, [fetchEquipamentos]);

    const handleSolicitarManutencao = async ({ id, nome, mensagem }) => {
        try {
            await solicitarManutencao({ id, nome, mensagem });
            await fetchEquipamentos();
            return true;
        } catch (e) {
            console.error(e);
            return false;
        }
    };

    const handleAtualizarStatus = async (id) => {
        setLoadingStatusId(id);
        try {
            await atualizarStatusAtivo(id);
            await fetchEquipamentos();
        } catch (e) {
            console.error(e);
        } finally {
            setLoadingStatusId(null);
        }
    };

    return {
        equipamentos,
        carregando,
        erro,
        loadingStatusId,
        fetchEquipamentos,
        handleSolicitarManutencao,
        handleAtualizarStatus,
    };
}