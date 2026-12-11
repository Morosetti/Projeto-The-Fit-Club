import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // O site é publicado em https://morosetti.github.io/Projeto-The-Fit-Club/
  base: '/Projeto-The-Fit-Club/',
  build: {
    // Mantém a pasta "build" que o script de deploy (gh-pages -d build) já usa
    outDir: 'build',
  },
  server: {
    // Mesmo comportamento do react-scripts: porta 3000 e abre o navegador
    port: 3000,
    open: true,
  },
})
