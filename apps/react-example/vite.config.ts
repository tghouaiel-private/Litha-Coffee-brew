import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Chemins relatifs : le build s'ouvre depuis n'importe quel sous-dossier.
  base: './',
  plugins: [react()],
})
