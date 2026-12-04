import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// BASE_PATH is set by the GitHub Pages workflow (e.g. /canarypoe/).
// Local dev and a custom domain use the root.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [vue()],
})
