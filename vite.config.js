import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    testMatch: ['**/*.test.jsx'],
    globals: true,
  },
  esbuild: {
    loader: 'jsx',
    include: /.*\.js[x]$/,
    exclude: [],
  },
});
