import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { liveWebMiningPlugin } from './server/liveMineMiddleware.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    liveWebMiningPlugin()
  ],
  server: {
    port: 5173,
    host: true
  }
})
