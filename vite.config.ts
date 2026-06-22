import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import mkcert from 'vite-plugin-mkcert'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    mkcert() // Automatyczne generowanie i zaufanie lokalnemu certyfikatowi SSL
  ],
  server: {
    https: {}, // Pusty obiekt pozwala zaspokoić typy TS, podczas gdy wtyczka mkcert wstrzykuje certyfikaty w runtime
    host: true,
    port: 5173,
  },
})
