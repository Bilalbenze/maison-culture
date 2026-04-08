import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // كل طلب يبدأ بـ /api يروح للـ backend تلقائياً
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
})
