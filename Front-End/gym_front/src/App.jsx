import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './pages/Login/Login';
import Home from "./pages/home/Home";
import Alunos from "./pages/home/Alunos";
import Treinos from "./pages/home/Cadastros";
import Manutencao from "./pages/home/Manutencao";
import PrivateRoute from "./components/validacao";
import CheckEmail from './pages/Login/verificandoEmail'
import Atualizar from './pages/home/Atualizar';
import NotFound from './pages/NotFound';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },

  {
    path: "/home",
    element: (
      <PrivateRoute>
        <Home />
      </PrivateRoute>
    ),
  },

  {
    path: "/alunos",
    element: (
      <PrivateRoute>
        <Alunos />
      </PrivateRoute>
    ),
  },

  {
    path: "/cadastro",
    element: (
      <PrivateRoute>
        <Treinos />
      </PrivateRoute>
    ),
  },

  {
    path: "/manutencao",
    element: (
      <PrivateRoute>
        <Manutencao />
      </PrivateRoute>
    ),
  },

  {
    path: "/atualizarInfoAluno/:id",
    element: (
      <PrivateRoute>
        <Atualizar />
      </PrivateRoute>
    ),
  },

  {
    path: "/login/verificar_email",
    element: <CheckEmail />
  },

  {
    path: '*',
    element: <NotFound />
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;