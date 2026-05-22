import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { resolve } from 'path'

/**
 * Vite 官网（https://vitejs.dev/）
 */
export default defineConfig({
  plugins: [
    svelte()
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src/')
    }
  },
  server: {
    host: 'localhost',
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
    rolldownOptions: {
      input: {
        main: resolve(__dirname, 'src/main.ts'),
      },
      output: {
        assetFileNames: '[name]/style.css',
        entryFileNames: '[name]/main.js',
      },
    },
    lib: {
      entry: resolve(__dirname, 'src/main.ts'),
      fileName: 'xr-design-mobile',
      formats: ['es', 'umd'],
    },
  },
})
