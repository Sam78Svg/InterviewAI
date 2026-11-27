import { defineConfig } from 'vite';

export default defineConfig({
  root: 'client',
  envDir: '..',
  esbuild: { jsx: 'automatic' },
  server: { proxy: { '/api': 'http://localhost:5000' } },
});
