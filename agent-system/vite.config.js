import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vite config — Vue 3, dev server on 5173
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    host: true
  }
})
