import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    allowedHosts: ['sb-6vl3rfit56g6.vercel.run'],
    port: 5173,
    proxy: {'/api': 'http://127.0.0.1:3000'},
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 5173,
    proxy: {'/api': 'http://127.0.0.1:3000'},
    strictPort: true,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    include: ['lucide-react', 'three', 'leaflet'],
  },
});
