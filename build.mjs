import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import { createSassPlugin } from './sass-plugin.mjs';
import { createSeoPlugin, getSeoSiteUrl, sitePages } from './seo.mjs';
import { prerenderPages } from './prerender.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const seoSiteUrl = getSeoSiteUrl(process.env.SEO_SITE_URL || 'https://ronan077msi.github.io/fudiciaire/');
const base = process.env.VITE_BASE_PATH || (process.env.SEO_SITE_URL ? seoSiteUrl.pathname : '/');

await build({
  configFile: false,
  root,
  base,
  plugins: [createSassPlugin(root, 'compressed'), createSeoPlugin(root, seoSiteUrl)],
  esbuild: false,
  resolve: { preserveSymlinks: true },
  optimizeDeps: { noDiscovery: true, include: [] },
  build: {
    minify: false,
    cssMinify: false,
    rollupOptions: {
      input: Object.fromEntries(Object.entries(sitePages).map(([key, { file }]) => [key, path.resolve(root, file)])),
    },
  },
});

await prerenderPages(root, base, sitePages);
