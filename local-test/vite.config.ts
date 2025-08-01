import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'use-clipboard-history': path.resolve(__dirname, '../src/index.ts'),
    },
  },
  server: {
    port: 3030,
    open: true,
  },
}); 