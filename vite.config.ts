import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this project from /CareerBridge-AI/ (not the domain root).
  base: '/CareerBridge-AI/',
  plugins: [react()],
})
