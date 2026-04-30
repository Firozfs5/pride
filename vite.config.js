import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react')) {
              return 'vendor'
            }
            if (id.includes('redux')) {
              return 'redux'
            }
            if (id.includes('framer-motion')) {
              return 'motion'
            }
          }
        },
      },
    },
  },
})