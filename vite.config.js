import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' para que las rutas funcionen tambien dentro de Cordova (file://)
export default defineConfig({
  plugins: [react()],
  base: './',
})
