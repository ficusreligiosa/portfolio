import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' lets the built site work from any folder (public_html or a subfolder)
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: true,
    port: 5173,
  },
})
