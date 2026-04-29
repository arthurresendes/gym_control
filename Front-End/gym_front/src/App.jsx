import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './pages/login/login'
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
])

function App() {
  return <RouterProvider router={router} />
}

export default App


