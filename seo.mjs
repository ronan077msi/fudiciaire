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
  const europeGuide = {
    ...blogPage.europeGuide,
    url: new URL('#' + blogPage.europeGuide.fragment, blogPage.url).href,
  };
  const europeGuidePath = blogPage.file + '#' + europeGuide.fragment;
  const legacyEuropeFile = 'vendre-en-europe.html';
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
    '> Cabinet fiduciaire à Lausanne. Accompagnement comptable, fiscal, financier et administratif des particuliers, des indépendants et des entreprises.',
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
    formatLink(europeGuide),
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

  function structuredData(data) {
    return {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll('<', '\\u003c'),
    };
  }

  function blogPosting(post, id, mainPageUrl, image) {
    return structuredData({
      '@type': 'BlogPosting',
      '@id': id,
      url: post.url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': mainPageUrl },
      isPartOf: { '@id': blogId },
      headline: post.label,
      description: post.summary,
      image,
      dateModified: post.lastModified,
      inLanguage: 'fr-CH',
      author: organization,
      publisher: organization,
    });
  }

  function serviceData(service, id) {
    return structuredData({
      '@type': 'Service',
      '@id': id,
      name: service.serviceName,
      serviceType: service.serviceType,
      description: service.summary,
      url: service.url,
      provider: organization,
    });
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
        const route = pathname.slice(base.length);
        if (route === legacyEuropeFile) {
          response.writeHead(301, { Location: base + europeGuidePath });
          response.end();
          return;
        }
        const file = discoveryFiles.get(route);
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
      const assets = Object.values(context.bundle ?? {});
      const getImageUrl = (image) => {
        const asset = image && assets.find((entry) => entry.type === 'asset' && entry.originalFileNames?.includes(image));
        return asset ? new URL(asset.fileName, siteUrl).href : undefined;
      };
      const imageUrl = getImageUrl(page.image);
      const faviconUrl = getImageUrl('assets/logo_bg_blanc.png') || '/assets/logo_bg_blanc.png';
      const tags = [
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', href: faviconUrl } },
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
        tags.push(blogPosting(page, page.url + '#article', page.url, imageUrl));
      }
      if (page === blogPage) {
        tags.push(
          structuredData({
            '@type': 'Blog',
            '@id': blogId,
            name: page.label,
            description: page.summary,
            url: page.url,
            inLanguage: 'fr-CH',
            publisher: organization,
            blogPost: [
              ...blogArticles.map(({ url }) => ({ '@id': url + '#article' })),
              { '@id': europeGuide.url },
            ],
          }),
          blogPosting(europeGuide, europeGuide.url, page.url, getImageUrl(europeGuide.image)),
          serviceData(europeGuide, new URL('#service-tva-ecommerce', page.url).href),
        );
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
        tags.push(serviceData(page, page.url + '#service'));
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
      const target = escapeMarkup('./' + europeGuidePath);
      this.emitFile({
        type: 'asset',
        fileName: legacyEuropeFile,
        source: `<!doctype html>
<html lang="fr-CH">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="refresh" content="0; url=${target}">
    <link rel="canonical" href="${escapeMarkup(blogPage.url)}">
    <title>Vendre en Europe | Fiduciaire Pfister</title>
  </head>
  <body>
    <p><a href="${target}">Lire le guide Vendre en Europe sur le blog</a></p>
  </body>
</html>
`,
      });
      if (siteUrl.hostname === 'fiduciairepfister.ch' && siteUrl.pathname === '/') {
        this.emitFile({
          type: 'asset',
          fileName: '.htaccess',
          source: [
            '<IfModule mod_headers.c>',
            '  Header always set Content-Security-Policy "frame-ancestors \'none\'"',
            '  Header always set X-Content-Type-Options "nosniff"',
            '  Header always set Referrer-Policy "strict-origin-when-cross-origin"',
            '</IfModule>',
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
