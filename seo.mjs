import path from 'node:path';

export const sitePages = {
  privacy: { file: 'politique-de-confidentialite/index.html', label: 'Politique de confidentialité', summary: 'Cookies, services tiers et préférences de confidentialité.' },
  main: { file: 'index.html', label: 'Bienvenue', summary: 'Présentation des services fiduciaires du cabinet.' },
  aPropos: { file: 'a-propos/index.html', label: 'À propos de nous', summary: 'Approche, valeurs et domaines d’expertise.' },
  contact: { file: 'contact/index.html', label: 'Contact', summary: 'Coordonnées à Lausanne et formulaire de contact.' },
  comptabilite: { file: 'comptabilite/index.html', label: 'Comptabilité', summary: 'Tenue comptable, suivi et comptes annuels.', service: true },
  fiscalite: { file: 'fiscalite/index.html', label: 'Fiscalité', summary: 'Déclarations, TVA, réclamations et représentation fiscale en Suisse.', image: 'assets/fiduciaire.webp', service: true },
  declarationImpot: { file: 'declaration-impot/index.html', label: "Déclaration d'impôt", summary: 'Déclarations des particuliers et des entreprises, conseil et checklist fiscale.', image: 'assets/fiscalite/entretien.avif', service: true },
  audit: { file: 'audit/index.html', label: 'Audit et analyse', summary: 'Examen des informations financières et des procédures internes.', service: true },
  gestion: { file: 'gestion/index.html', label: 'Gestion', summary: 'Suivi des résultats, budget, trésorerie et organisation selon le mandat.', service: true },
  salaryRh: { file: 'salaires-rh.html', label: 'Salaires et RH', summary: 'Gestion salariale, obligations sociales et administration du personnel.', service: true },
  creationEntreprise: { file: 'creation-entreprise/index.html', label: 'Création d’entreprise', summary: 'Accompagnement dans la constitution d’une entreprise en Suisse.', service: true },
  domiciliation: { file: 'domiciliation/index.html', label: 'Domiciliation', summary: 'Adresse professionnelle et accompagnement selon les prestations convenues.', service: true },
};

export function getSeoSiteUrl(configuredUrl) {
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
  const sitemapUrl = new URL('sitemap.xml', siteUrl).href;
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map(({ url }) => `  <url><loc>${escapeMarkup(url)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
  const llms = [
    '# Fiduciaire Pfister',
    '',
    '> Cabinet fiduciaire à Lausanne, en Suisse. Accompagnement comptable, fiscal, financier et administratif des particuliers, des indépendants et des entreprises.',
    '',
    'Les prestations et les conditions sont définies selon la situation et le mandat. La page Contact permet de joindre le cabinet.',
    '',
    '## Le cabinet',
    '',
    ...pages.filter((page) => !page.service).map(formatLink),
    '',
    '## Prestations',
    '',
    ...pages.filter((page) => page.service).map(formatLink),
    '',
  ].join('\n');

  function formatLink({ label, url, summary }) {
    return `- [${label}](${url}): ${summary}`;
  }

  return {
    name: 'fiduciaire-seo',
    transformIndexHtml(html, context) {
      const page = pagesByFile.get(path.resolve(context.filename));
      if (!page) return;
      const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
      const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1];
      const tags = [
        { tag: 'link', attrs: { rel: 'canonical', href: page.url } },
        { tag: 'meta', attrs: { property: 'og:url', content: page.url } },
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'fr_CH' } },
        { tag: 'meta', attrs: { property: 'og:site_name', content: 'Fiduciaire Pfister' } },
      ];
      if (title) tags.push({ tag: 'meta', attrs: { property: 'og:title', content: title } });
      if (description) tags.push({ tag: 'meta', attrs: { property: 'og:description', content: description } });
      if (page.image) {
        const image = Object.values(context.bundle ?? {}).find((entry) =>
          entry.type === 'asset' && entry.originalFileNames?.includes(page.image));
        if (image) tags.push({ tag: 'meta', attrs: { property: 'og:image', content: new URL(image.fileName, siteUrl).href } });
      }
      if (page.file === 'index.html') {
        tags.push({
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              { '@type': 'Organization', '@id': siteUrl.href + '#cabinet', name: 'Fiduciaire Pfister', url: siteUrl.href, telephone: '+41212184118' },
              { '@type': 'WebSite', name: 'Fiduciaire Pfister', url: siteUrl.href, inLanguage: 'fr-CH', publisher: { '@id': siteUrl.href + '#cabinet' } },
            ],
          }).replaceAll('<', '\\u003c'),
        });
      }
      return tags;
    },
    generateBundle() {
      for (const [fileName, source] of [['sitemap.xml', sitemap], ['robots.txt', robots], ['llms.txt', llms]]) {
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
