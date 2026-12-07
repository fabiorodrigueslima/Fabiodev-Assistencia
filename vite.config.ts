import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Configuração do Vite.
// Aqui ligamos 2 ferramentas: o React e o Tailwind.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
