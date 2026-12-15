import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // DEV_API_PROXY lets the dev server read from a deployed API (e.g. for previews)
    // when no local backend is running. Defaults to the local backend.
    proxy: {
      '/api': { target: process.env.DEV_API_PROXY || 'http://localhost:5000', changeOrigin: true },
      '/uploads': { target: process.env.DEV_API_PROXY || 'http://localhost:5000', changeOrigin: true }
    }
  }
})
