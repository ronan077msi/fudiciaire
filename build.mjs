import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import { createSassPlugin } from './sass-plugin.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));

await build({
  configFile: false,
  root,
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [createSassPlugin(root, 'compressed')],
  esbuild: false,
  resolve: { preserveSymlinks: true },
  optimizeDeps: { noDiscovery: true, include: [] },
  build: {
    minify: false,
    cssMinify: false,
    rollupOptions: {
      input: {
        main: path.resolve(root, 'index.html'),
        contact: path.resolve(root, 'contact/index.html'),
      },
    },
  },
});
