import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { seoStaticPagesPlugin } from './scripts/seoPrerenderPlugin.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoStaticPagesPlugin()],
  build: {
    sourcemap: false
  },
  server: {
    watch: {
      ignored: [
        /[/\\](video-studio|video-intro-assets|Founder Image)([/\\]|$)/,
      ],
    },
  },
})
