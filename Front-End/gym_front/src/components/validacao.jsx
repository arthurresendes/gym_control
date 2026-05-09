import { Navigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');

    if (!token) {
        Swal.fire({
            title: 'Acesso Restrito',
            text: 'Faça login para continuar',
            icon: 'info',
            confirmButtonText: 'Entrar'
        });

        return <Navigate to="/" replace />;
    }

    return children;
};

export default PrivateRoute;