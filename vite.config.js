import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Basic Vite setup that turns our React code into a website.
export default defineConfig({
  plugins: [react()],
})
