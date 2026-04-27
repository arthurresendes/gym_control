import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './pages/login/login'
import Documentacao from './pages/documentacao/docs';

const router = createBrowserRouter([
  {
    path: "/",          // Rota padrão (Home)
    element: <Login />,
  },
  {
    path: "/docs",
    element: <Documentacao />,
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App


