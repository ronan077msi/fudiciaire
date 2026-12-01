import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));
const server = await preview({
  configFile: false,
  root,
  resolve: { preserveSymlinks: true },
  preview: { host: '127.0.0.1', port: 4173 },
});

server.printUrls();
