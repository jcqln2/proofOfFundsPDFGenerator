import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  root: '.', // Explicitly set the root to the project directory
  publicDir: 'public', // Use public directory for static assets
  build: {
    outDir: 'dist', // Output to dist
    rollupOptions: {
      input: './public/index.html', // Explicitly set entry point
    },
  },
});