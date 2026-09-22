import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// El sitio se publica en GitHub Pages bajo el nombre del repositorio
// (mardilas-dotcom.github.io/pg-moscas/), así que los archivos no cuelgan de la
// raíz del dominio y hay que decírselo a Vite. Si algún día se publica en un
// dominio propio, esto vuelve a ser '/'.
const BASE = '/pg-moscas/'

export default defineConfig({
  base: BASE,
  plugins: [react()],
  server: { port: 5173, open: true },
})
