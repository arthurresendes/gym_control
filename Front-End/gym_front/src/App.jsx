import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './pages/login/Login';
import Home from "./pages/home/Home"; 
import Alunos from "./pages/home/Alunos"; 
import Treinos from "./pages/home/Cadastros";
import Manutencao from "./pages/home/Manutencao";
import Documentacao from './pages/documentacao/docs';
import Front from './pages/documentacao/front';
import Back from './pages/documentacao/back';
import Database from './pages/documentacao/database';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/home", 
    element: <Home />,
  },
  {
    path: "/docs",
    element: <Documentacao />,
  },
  {
    path: "/docs/front",
    element: <Front />,
  },
  {
    path: "/docs/back",
    element: <Back />,
  },
  {
    path: "/docs/database",
    element: <Database />,
  },
  {
    path: "/alunos",
    element: <Alunos />,
  },
  {
    path: "/cadastro",
    element: <Treinos />,
  },
  {
    path: "/manutencao",
    element: <Manutencao />,
  },

]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;