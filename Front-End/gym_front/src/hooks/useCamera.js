import { useState, useRef, useCallback, useEffect } from "react";

export const useCamera = () => {
    const videoRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [foto, setFoto] = useState(null);
    const [cameraAberta, setCameraAberta] = useState(false);

    // Quando cameraAberta vira true e o video renderiza, conecta o stream
    useEffect(() => {
        if (cameraAberta && stream && videoRef.current) {
            videoRef.current.srcObject = stream;
        }
    }, [cameraAberta, stream]);

    const abrirCamera = useCallback(async () => {
        try {
            const s = await navigator.mediaDevices.getUserMedia({ video: true });
            setStream(s);
            setCameraAberta(true);
        } catch (err) {
            console.error("Erro ao abrir câmera:", err);
            alert("Não foi possível acessar a câmera. Verifique as permissões do navegador.");
        }
    }, []);

    const fecharCamera = useCallback(() => {
        stream?.getTracks().forEach(t => t.stop());
        setStream(null);
        setCameraAberta(false);
    }, [stream]);

    const tirarFoto = useCallback(() => {
        const canvas = document.createElement("canvas");
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        canvas.getContext("2d").drawImage(videoRef.current, 0, 0);
        const base64 = canvas.toDataURL("image/jpeg");
        setFoto(base64);
        fecharCamera();
    }, [fecharCamera]);

    const limparFoto = () => setFoto(null);

    return { videoRef, foto, cameraAberta, abrirCamera, fecharCamera, tirarFoto, limparFoto };
};