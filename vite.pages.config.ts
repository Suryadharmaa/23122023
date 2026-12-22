import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  base: '/23122023/',
  plugins: [react()],
  server: { watch: { ignored: ['**/.sites-runtime/**'] } },
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  build: { outDir: 'dist-pages', emptyOutDir: true },
});
