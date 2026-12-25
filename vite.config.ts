import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs work on both the GitHub Pages project URL and strydesmade.com.
  base: './',
  plugins: [react()],
})
