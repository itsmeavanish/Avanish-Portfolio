import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Two pages: the portfolio and the interactive resume (keeps the original resume.html URL).
    rollupOptions: {
      input: {
        main: 'index.html',
        resume: 'resume.html',
      },
    },
  },
})
