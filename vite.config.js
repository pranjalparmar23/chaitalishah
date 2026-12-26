import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE is set by the production deploy workflow (GitHub Pages serves the
// site from /<repo-name>/). Locally and in CI builds it defaults to "/".
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  test: {
    environment: 'node',
  },
})
