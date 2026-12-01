import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// When React asks for /api/..., Vite passes the question to our Node server.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5199,
    strictPort: true,
    fs: { allow: ['..'] }, // lets the game use ../shared/market.js
    proxy: { '/api': 'http://localhost:3199' },
  },
});
