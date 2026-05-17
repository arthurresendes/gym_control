import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function useAuth() {
    const navigate = useNavigate();
    const [user, setUser] = useState(() => {
        const sessao = localStorage.getItem('user_session');
        if (sessao) {
            try {
                return JSON.parse(sessao);
            } catch (e) {
                localStorage.removeItem("user_session");
                return null;
            }
        }
        return null;
    });

    useEffect(() => {
        if (!user) {
            navigate("/");
        }
    }, [user, navigate]);

    const logout = () => {
        localStorage.removeItem("user_session");
        setUser(null);
        navigate("/");
    };

    // CORREÇÃO: expondo o token para os componentes
    return { user, token: user?.token, logout };
}