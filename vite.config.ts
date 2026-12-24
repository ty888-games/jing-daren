import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    port: 5174,
    open: false,
    host: true,
  },
  build: {
    target: 'es2020',
    sourcemap: false,
    outDir: 'dist',
  },
});
