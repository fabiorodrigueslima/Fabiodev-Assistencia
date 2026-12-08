import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const raiz = document.getElementById('root')!
const site = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Depois do "npm run build", o HTML já vem pronto (pré-renderizado).
// Nesse caso, o React só "liga" os botões e efeitos em cima dele (hydrateRoot).
// No "npm run dev", o HTML vem vazio, e o React desenha tudo (createRoot).
if (raiz.hasChildNodes()) {
  hydrateRoot(raiz, site)
} else {
  createRoot(raiz).render(site)
}
