import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import { createSassPlugin } from './sass-plugin.mjs';
import { createSeoPlugin, getSeoSiteUrl, sitePages } from './seo.mjs';
import { prerenderPages } from './prerender.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const seoSiteUrl = getSeoSiteUrl(process.env.SEO_SITE_URL || undefined);
const base = process.env.VITE_BASE_PATH || (process.env.SEO_SITE_URL ? seoSiteUrl.pathname : '/');
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  'frame-src https://www.google.com',
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
].join('; ');

await build({
  configFile: false,
  root,
  base,
  plugins: [
    createSassPlugin(root, 'compressed'),
    {
      name: 'fiduciaire-content-security-policy',
      transformIndexHtml() {
        return [{
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: contentSecurityPolicy },
          injectTo: 'head-prepend',
        }];
      },
    },
    createSeoPlugin(root, seoSiteUrl),
  ],
  esbuild: false,
  resolve: { preserveSymlinks: true },
  optimizeDeps: { noDiscovery: true, include: [] },
  build: {
    minify: false,
    cssMinify: false,
    rollupOptions: {
      input: {
        ...Object.fromEntries(Object.entries(sitePages).map(([key, { file }]) => [key, path.resolve(root, file)])),
        portail: path.resolve(root, 'portail/index.html'),
      },
    },
  },
});

await prerenderPages(root, base, sitePages);
