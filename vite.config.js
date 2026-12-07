import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      // Workaround: react-datepicker 4 sets "browser" to a UMD bundle, which Vite
      // prefers over "module". That bundle's default export is an object, so
      // <DatePicker> crashes. Use the ES build until react-datepicker is upgraded.
      { find: /^react-datepicker$/, replacement: 'react-datepicker/dist/es/index.js' },
    ],
  },
  build: {
    // Keep the CRA output folder so the Vercel output directory setting stays valid.
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    css: true,
  },
})
