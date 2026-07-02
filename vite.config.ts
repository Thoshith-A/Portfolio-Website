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
        // Function form (NOT object form): the object form force-wires the
        // three/r3f chunks into the entry's static imports, defeating the
        // lazy-loaded <Scene> and putting ~1.1 MB back on the critical path.
        manualChunks(id) {
          // Vite's virtual preload-helper is used by the entry's lazy import —
          // if Rollup drops it into the r3f chunk, the entry must statically
          // import the whole 3D stack again. Keep it with the react vendor.
          if (id.includes('vite/preload-helper')) return 'react'
          if (!id.includes('node_modules')) return undefined
          // Pin React + shared state libs to their own chunk FIRST — otherwise
          // Rollup's merge heuristic can fold them into the r3f chunk, forcing
          // the entry to statically import the whole 3D stack just to get them.
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler|zustand)[\\/]/.test(id)) return 'react'
          if (/[\\/]node_modules[\\/](three|three-stdlib)[\\/]/.test(id)) return 'three'
          if (
            id.includes('@react-three') ||
            /[\\/]node_modules[\\/]postprocessing[\\/]/.test(id) ||
            /[\\/]node_modules[\\/]maath[\\/]/.test(id)
          )
            return 'r3f'
          if (
            /[\\/]node_modules[\\/]gsap[\\/]/.test(id) ||
            id.includes('framer-motion') ||
            id.includes('motion-dom') ||
            id.includes('motion-utils') ||
            /[\\/]node_modules[\\/]lenis[\\/]/.test(id)
          )
            return 'motion'
          return undefined
        },
      },
    },
  },
})
