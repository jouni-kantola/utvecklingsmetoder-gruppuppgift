import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages visar sidan under repots namn
  base: '/utvecklingsmetoder-gruppuppgift/',
  test: {
    environment: 'jsdom',
    // gör att Testing Library städar bort det renderade efter varje test
    globals: true,
  },
})
