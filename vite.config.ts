import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    svelte()
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src/')
    }
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/main.ts'),
      name: 'MobileSvelteComponents',
      fileName: 'main',
      formats: ['es', 'umd'],
    },
    rolldownOptions: {
      input: {
        main: resolve(__dirname, 'src/main.ts'),
      },
      output: {
        assetFileNames: '[name]/style.css',
        chunkFileNames: '[name]/main.js',
        entryFileNames: '[name]/main.js',
      },
    },
  },
})
