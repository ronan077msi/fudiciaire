import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';
import { createServer } from 'vite';
import { createSassPlugin } from './sass-plugin.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));

const server = await createServer({
  configFile: false,
  root,
  plugins: [createSassPlugin(root)],
  css: { preprocessorOptions: { scss: { implementation: sass } } },
  esbuild: false,
  resolve: { preserveSymlinks: true },
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { host: '127.0.0.1', port: 5173 },
});

await server.listen();
server.printUrls();

async function shutdown() {
  await server.close();
  process.exit(0);
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
