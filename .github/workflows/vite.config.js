import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Project Pages serves the site under /Bangalore-traffic-solver-plan/,
  // so built asset URLs must be relative to that subpath. Without this,
  // the built JS/CSS load from /assets/... and 404 on GitHub Pages.
  base: '/Bangalore-traffic-solver-plan/',
})
