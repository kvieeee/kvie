import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this repo at https://kvieeee.github.io/kvie/
  base: '/kvie/',
  plugins: [react()],
})
