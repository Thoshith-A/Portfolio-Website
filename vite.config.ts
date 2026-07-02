import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    watch: {
      // Don't watch static assets in public/. On Windows the Search indexer /
      // antivirus briefly locks newly-added image files, which makes the native
      // file-watcher throw EBUSY and crash the dev server. Public assets are
      // still served fine — just refresh the browser after swapping an image.
      ignored: ['**/public/**'],
    },
  },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', 'three-stdlib'],
          r3f: ['@react-three/fiber', '@react-three/drei', '@react-three/postprocessing'],
          motion: ['gsap', 'framer-motion', 'lenis'],
        },
      },
    },
  },
})
