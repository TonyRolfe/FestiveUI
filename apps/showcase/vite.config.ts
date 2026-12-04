import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { festiveAliases } from '../../festive.aliases';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: festiveAliases },
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
  },
  server: {
    port: 5173,
    strictPort: true,
  },
});
