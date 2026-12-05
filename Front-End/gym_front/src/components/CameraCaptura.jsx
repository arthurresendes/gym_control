import { Camera, X, RefreshCw } from "lucide-react";

export function CameraCaptura({ foto, cameraAberta, videoRef, abrirCamera, fecharCamera, tirarFoto, limparFoto }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>

            {/* Preview da foto tirada */}
            {foto && (
                <div style={{ position: "relative" }}>
                    <img src={foto} alt="Foto" style={{ width: 160, height: 160, borderRadius: "50%", objectFit: "cover", border: "3px solid #10b981" }} />
                    <button type="button" onClick={limparFoto} style={{
                        position: "absolute", top: 0, right: 0, background: "#ef4444", border: "none",
                        borderRadius: "50%", width: 28, height: 28, cursor: "pointer", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center"
                    }}>
                        <X size={14} />
                    </button>
                </div>
            )}

            {/* Câmera ao vivo */}
            {cameraAberta && (
                <div style={{ position: "relative" }}>
                    <video ref={videoRef} autoPlay playsInline style={{ width: 280, borderRadius: "12px" }} />
                    <div style={{ display: "flex", gap: "8px", marginTop: "0.5rem", justifyContent: "center" }}>
                        <button type="button" onClick={tirarFoto} style={{
                            padding: "0.5rem 1rem", backgroundColor: "#10b981", color: "#fff",
                            border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: 600
                        }}>
                            Tirar Foto
                        </button>
                        <button type="button" onClick={fecharCamera} style={{
                            padding: "0.5rem 1rem", backgroundColor: "#ef4444", color: "#fff",
                            border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: 600
                        }}>
                            Cancelar
                        </button>
                    </div>
                </div>
            )}

            {/* Botão abrir câmera */}
            {!cameraAberta && !foto && (
                <button type="button" onClick={abrirCamera} style={{
                    display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.6rem 1.2rem",
                    backgroundColor: "#F3F6FA", border: "1px solid #D9E3EF", color: "#26384D", borderRadius: "6px",
                    cursor: "pointer", fontWeight: 600, fontSize: "0.9rem"
                }}>
                    <Camera size={18} />
                    Tirar foto
                </button>
            )}

            {/* Trocar foto */}
            {foto && !cameraAberta && (
                <button type="button" onClick={abrirCamera} style={{
                    display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem",
                    backgroundColor: "#F3F6FA", border: "1px solid #D9E3EF", color: "#26384D", borderRadius: "6px",
                    cursor: "pointer", fontSize: "0.85rem"
                }}>
                    <RefreshCw size={14} />
                    Trocar foto
                </button>
            )}
        </div>
    );
}