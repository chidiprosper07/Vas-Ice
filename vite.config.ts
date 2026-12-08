import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    ...(isSsrBuild
      ? {}
      : {
          rollupOptions: {
            output: {
              manualChunks(id: string) {
                if (!id.includes('node_modules')) return undefined
                if (id.includes('framer-motion')) return 'motion'
                if (id.includes('react') || id.includes('scheduler')) return 'react'
                return undefined
              },
            },
          },
        }),
  },
}))
