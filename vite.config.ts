import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path configured for GitHub Pages deployment (e.g., https://<user>.github.io/ev-mantra/)
// When deploying to a custom domain or root, set VITE_BASE_PATH=/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
