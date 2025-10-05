import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANT: Replace 'white-fish-records' with the exact name of your GitHub repository.
  base: '/white-fish-records/',
})
