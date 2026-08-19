// Alternate build: packs the whole landing into one HTML file to preview it
// without a server or credentials.  npx vite build --config vite.preview.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  resolve: {
    alias: [
      {
        find: /^\.\.\/\.\.\/lib\/firebase$/,
        replacement: fileURLToPath(new URL('./src/lib/firebase.preview.js', import.meta.url)),
      },
    ],
  },
  build: { outDir: 'dist-preview', assetsInlineLimit: 100000000, cssCodeSplit: false },
})
