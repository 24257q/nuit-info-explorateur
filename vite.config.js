import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base : le site est publié sur https://24257q.github.io/nuit-info-explorateur/
export default defineConfig({
  plugins: [react()],
  base: '/nuit-info-explorateur/',
})
