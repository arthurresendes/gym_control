import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './pages/Login/Login';
import Home from "./pages/home/Home";
import Alunos from "./pages/home/Alunos";
import Treinos from "./pages/home/Cadastros";
import Manutencao from "./pages/home/Manutencao";
import Documentacao from './pages/documentacao/docs';
import Front from './pages/documentacao/front';
import Back from './pages/documentacao/back';
import Database from './pages/documentacao/database';
import PrivateRoute from "./components/validacao";
import CheckEmail from './pages/Login/verificandoEmail'
import Atualizar from './pages/home/Atualizar';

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
    path: "/docs",
    element: (
      <PrivateRoute>
        <Documentacao />
      </PrivateRoute>
    ),
  },

  {
    path: "/docs/front",
    element: (
      <PrivateRoute>
        <Front />
      </PrivateRoute>
    ),
  },

  {
    path: "/docs/back",
    element: (
      <PrivateRoute>
        <Back />
      </PrivateRoute>
    ),
  },

  {
    path: "/docs/database",
    element: (
      <PrivateRoute>
        <Database />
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
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;