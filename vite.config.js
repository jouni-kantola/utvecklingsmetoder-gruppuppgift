import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages visar sidan under repots namn
  base: '/utvecklingsmetoder-gruppuppgift/',
  test: {
    environment: 'jsdom',
  },
})
