import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';
import { createServer } from 'vite';
import { createSassPlugin } from './sass-plugin.mjs';
import { createSeoPlugin, getSeoSiteUrl, sitePages } from './seo.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));

const directoryRoutes = new Set(Object.values(sitePages)
  .filter(({ file }) => file.endsWith('/index.html'))
  .map(({ file }) => '/' + file.slice(0, -'/index.html'.length)));

const directoryRedirects = {
  name: 'fiduciaire-directory-redirects',
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      const url = new URL(request.url, 'http://localhost');
      if (!directoryRoutes.has(url.pathname)) return next();
      response.writeHead(302, { Location: url.pathname + '/' + url.search });
      response.end();
    });
  },
};

const server = await createServer({
  configFile: false,
  root,
  plugins: [directoryRedirects, createSassPlugin(root), createSeoPlugin(root, getSeoSiteUrl(process.env.SEO_SITE_URL || undefined))],
  css: { preprocessorOptions: { scss: { implementation: sass } } },
  esbuild: false,
  resolve: { preserveSymlinks: true },
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { host: '127.0.0.1', port: Number(process.env.PFISTER_DEV_PORT || 5173) },
});

await server.listen();
server.printUrls();

async function shutdown() {
  await server.close();
  process.exit(0);
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
