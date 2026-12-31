import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 700,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three-core',
              test: /[\\/]node_modules[\\/]three[\\/]/,
              priority: 30,
            },
            {
              name: 'r3f-vendor',
              test: /[\\/]node_modules[\\/]@react-three[\\/]/,
              priority: 25,
            },
            {
              name: 'motion-vendor',
              test: /[\\/]node_modules[\\/](gsap|lenis|framer-motion)[\\/]/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
})
