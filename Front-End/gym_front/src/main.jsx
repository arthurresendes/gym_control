import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './index.css'
import { BuscaAlunoProvider } from './context/BuscaAlunoProvider.jsx'
import { BuscaEquipamentoProvider } from './context/BuscaEquipamentoProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BuscaAlunoProvider>
      <BuscaEquipamentoProvider>
        <App />
      </BuscaEquipamentoProvider>
    </BuscaAlunoProvider>
  </StrictMode>,
)
