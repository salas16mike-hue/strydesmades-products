import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Absolute asset URLs keep deep links working when the host serves index.html for every path.
  base: '/',
  plugins: [react()],
})
