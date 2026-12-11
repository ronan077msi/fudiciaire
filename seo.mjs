import path from 'node:path';

import siteData from './site-data.json' with { type: 'json' };

export const sitePages = siteData.pages;

export function getSeoSiteUrl(configuredUrl = 'https://ronan077msi.github.io/fudiciaire/') {
  const url = new URL(configuredUrl);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error('SEO_SITE_URL doit être une URL HTTPS sans identifiants, requête ni fragment.');
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  return url;
}

const escapeMarkup = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
})[character]);

export function createSeoPlugin(root, siteUrl) {
  const pages = Object.values(sitePages).map((page) => ({
    ...page,
    url: new URL(page.file.replace(/(^|\/)index\.html$/, '$1'), siteUrl).href,
  }));
  const pagesByFile = new Map(pages.map((page) => [path.resolve(root, page.file), page]));
  const nexusPage = pagesByFile.get(path.resolve(root, sitePages.marketing.file));
  const blogPage = pagesByFile.get(path.resolve(root, sitePages.blog.file));
  const blogArticles = pages.filter((page) => page.article);
  const blogId = blogPage.url + '#blog';
  const organization = { '@type': 'Organization', '@id': siteUrl.href + '#cabinet', name: siteData.name, url: siteUrl.href };
  const sitemapUrl = new URL('sitemap.xml', siteUrl).href;
  const llmsUrl = new URL('llms.txt', siteUrl).href;
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map(({ url, lastModified }) => [
      '  <url>',
      `    <loc>${escapeMarkup(url)}</loc>`,
      ...(lastModified ? [`    <lastmod>${escapeMarkup(lastModified)}</lastmod>`] : []),
      '  </url>',
    ].join('\n')),
    '</urlset>',
    '',
  ].join('\n');
  const robots = [
    `# Fichier d’exploration à servir à la racine de l’hôte : ${new URL('/robots.txt', siteUrl).href}`,
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${sitemapUrl}`,
    '',
  ].join('\n');
  const llms = [
    '# Fiduciaire Pfister',
    '',
    '> Cabinet fiduciaire à Lausanne, en Suisse. Accompagnement comptable, fiscal, financier et administratif des particuliers, des indépendants et des entreprises.',
    '',
    'Les prestations et les conditions sont définies selon la situation et le mandat. La page Contact permet de joindre le cabinet.',
    '',
    '## Le cabinet',
    '',
    ...pages.filter((page) => !page.service && !page.article && page !== blogPage).map(formatLink),
    '',
    '## Prestations',
    '',
    ...pages.filter((page) => page.service && page !== nexusPage).map(formatLink),
    '',
    '## Blog et guides',
    '',
    formatLink(blogPage),
    ...blogArticles.map(formatLink),
    '',
    '## Nexus Marketing Digital',
    '',
    formatLink(nexusPage),
    formatLink({
      label: 'Automatisation des tâches',
      url: new URL('#automatisation', nexusPage.url).href,
      summary: 'Suivi des prospects, e-mails automatisés, messagerie avec relais humain et connexion des formulaires, CRM et tableaux de bord.',
    }),
    '',
  ].join('\n');

  function formatLink({ label, url, summary }) {
    return `- [${label}](${url}): ${summary}`;
  }

  const discoveryFiles = new Map([
    ['sitemap.xml', { source: sitemap, contentType: 'application/xml; charset=utf-8' }],
    ['robots.txt', { source: robots, contentType: 'text/plain; charset=utf-8' }],
    ['llms.txt', { source: llms, contentType: 'text/plain; charset=utf-8' }],
  ]);

  return {
    name: 'fiduciaire-seo',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const { pathname } = new URL(request.url, 'http://localhost');
        const base = server.config.base;
        if (!pathname.startsWith(base) || !['GET', 'HEAD'].includes(request.method)) return next();
        const file = discoveryFiles.get(pathname.slice(base.length));
        if (!file) return next();
        response.setHeader('Content-Type', file.contentType);
        response.end(request.method === 'HEAD' ? undefined : file.source);
      });
    },
    transformIndexHtml(html, context) {
      const page = pagesByFile.get(path.resolve(context.filename));
      if (!page) return;
      const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
      const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1];
      const image = page.image && Object.values(context.bundle ?? {}).find((entry) =>
        entry.type === 'asset' && entry.originalFileNames?.includes(page.image));
      const imageUrl = image ? new URL(image.fileName, siteUrl).href : undefined;
      const tags = [
        { tag: 'link', attrs: { rel: 'canonical', href: page.url } },
        { tag: 'link', attrs: { rel: 'describedby', href: llmsUrl } },
        { tag: 'meta', attrs: { property: 'og:url', content: page.url } },
        { tag: 'meta', attrs: { property: 'og:type', content: page.article ? 'article' : 'website' } },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'fr_CH' } },
        { tag: 'meta', attrs: { property: 'og:site_name', content: 'Fiduciaire Pfister' } },
      ];
      if (title) tags.push({ tag: 'meta', attrs: { property: 'og:title', content: title } });
      if (description) tags.push({ tag: 'meta', attrs: { property: 'og:description', content: description } });
      if (imageUrl) {
        tags.push({ tag: 'meta', attrs: { property: 'og:image', content: imageUrl } });
        if (page.imageAlt) tags.push({ tag: 'meta', attrs: { property: 'og:image:alt', content: page.imageAlt } });
      }
      if (page.article) {
        tags.push({
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            '@id': page.url + '#article',
            mainEntityOfPage: { '@type': 'WebPage', '@id': page.url },
            isPartOf: { '@id': blogId },
            headline: page.label,
            description: page.summary,
            image: imageUrl,
            dateModified: page.lastModified,
            inLanguage: 'fr-CH',
            author: organization,
            publisher: organization,
          }).replaceAll('<', '\\u003c'),
        });
      }
      if (page === blogPage) {
        tags.push({
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Blog',
            '@id': blogId,
            name: page.label,
            description: page.summary,
            url: page.url,
            inLanguage: 'fr-CH',
            publisher: organization,
            blogPost: blogArticles.map(({ url }) => ({ '@id': url + '#article' })),
          }).replaceAll('<', '\\u003c'),
        });
      }
      if (page === blogPage || page.article) {
        const crumbs = [
          { name: 'Accueil', item: siteUrl.href },
          { name: 'Blog', item: blogPage.url },
          ...(page.article ? [{ name: page.label, item: page.url }] : []),
        ];
        tags.push({
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map((crumb, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              ...crumb,
            })),
          }).replaceAll('<', '\u003c'),
        });
      }
      if (page.serviceName) {
        tags.push({
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': page.url + '#service',
            name: page.serviceName,
            serviceType: page.serviceType,
            description: page.summary,
            url: page.url,
            provider: { '@type': 'Organization', '@id': siteUrl.href + '#cabinet', name: siteData.name },
          }).replaceAll('<', '\\u003c'),
        });
      }
      if (page.file === 'index.html') {
        tags.push({
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              { '@type': 'Organization', '@id': siteUrl.href + '#cabinet', name: 'Fiduciaire Pfister', url: siteUrl.href, telephone: siteData.phone.replaceAll(' ', '') },
              { '@type': 'WebSite', name: 'Fiduciaire Pfister', url: siteUrl.href, inLanguage: 'fr-CH', publisher: { '@id': siteUrl.href + '#cabinet' } },
            ],
          }).replaceAll('<', '\\u003c'),
        });
      }
      return tags;
    },
    generateBundle() {
      for (const [fileName, { source }] of discoveryFiles) {
        this.emitFile({ type: 'asset', fileName, source });
      }
      if (siteUrl.hostname === 'fiduciairepfister.ch' && siteUrl.pathname === '/') {
        this.emitFile({
          type: 'asset',
          fileName: '.htaccess',
          source: [
            'RedirectMatch 301 ^/creation-liquidation/?$ /creation-entreprise/',
            'RedirectMatch 301 ^/salaires-rh/?$ /salaires-rh.html',
            'RedirectMatch 301 ^/declaration-dimpots/?$ /declaration-impot/',
            '',
          ].join('\n'),
        });
      }
    },
  };
}
