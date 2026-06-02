import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    // Pre-bundle these so Vite doesn't try to re-transform them on the fly
    include: ['pdf-lib'],
    exclude: ['pdfjs-dist'],
  },
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks: {
          pdflib: ['pdf-lib'],
          react:  ['react', 'react-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
})
