import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    // While developing, the website and the API run on different ports.
    proxy: { '/api': 'http://localhost:5080' },
  },
  build: {
    // The API serves what is here.
    outDir: '../src/GraveLeases.Api/wwwroot',
    emptyOutDir: true,
    // Chakra UI and framer-motion are most of it, as in the Cemetery Registry. One file is fine for one page.
    chunkSizeWarningLimit: 800,
  },
})
