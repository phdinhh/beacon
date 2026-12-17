import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    // Let the dev server read ../shared, which sits outside the client folder
    fs: {
      allow: ['.', '../shared'],
    },
  },
})
