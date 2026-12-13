import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 5174 so this app can run next to product-frontend (5173)
  server: { port: 5174 },
})
