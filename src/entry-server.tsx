// ARQUIVO DE "PRÉ-RENDERIZAÇÃO"
// Este arquivo NÃO roda no navegador. Ele roda só no computador,
// quando você digita "npm run build".
//
// Ele transforma o site em HTML pronto, com todos os textos.
// Por quê? Porque muitos robôs (de IAs como ChatGPT e Claude, e às vezes o Google)
// não rodam JavaScript. Sem isso, eles veriam uma página vazia.

import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

// Estes dados também são usados para criar os arquivos
// robots.txt, sitemap.xml e llms.txt (veja scripts/prerender.js)
export { contato } from './config/contato'
export { servicos } from './dados/servicos'
export { perguntas } from './dados/perguntas'
