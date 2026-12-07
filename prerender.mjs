import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { preview } from 'vite';

const browserPath = () => [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((candidate) => candidate && existsSync(candidate));

export async function prerenderPages(root, base, pages) {
  const executablePath = browserPath();
  if (!executablePath) throw new Error('Le pré-rendu nécessite Chrome ou Chromium. Indiquez son chemin dans CHROME_PATH.');

  const server = await preview({ configFile: false, root, base, preview: { host: '127.0.0.1', port: 0 } });
  let browser;
  try {
    browser = await puppeteer.launch({ executablePath, headless: true });
    const page = await browser.newPage();
    // Keep static HTML in the site's source language regardless of the build machine.
    await page.evaluateOnNewDocument(() => {
      Object.defineProperties(navigator, {
        languages: { value: ['fr-CH'] },
        language: { value: 'fr-CH' },
      });
    });
    const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.setRequestInterception(true);
    page.on('request', (request) => {
      if (request.url().startsWith(origin + '/') || request.url().startsWith('data:')) request.continue();
      else request.abort();
    });

    for (const { file } of Object.values(pages)) {
      const route = file.replace(/(^|\/)index\.html$/, '$1');
      const response = await page.goto(origin + server.config.base + route, { waitUntil: 'domcontentloaded' });
      if (!response?.ok()) throw new Error(`Échec du pré-rendu de ${file}.`);
      await page.waitForSelector('#app > footer');
      const markup = await page.$eval('#app', (element) => {
        const snapshot = element.cloneNode(true);
        const submitButton = snapshot.querySelector('#pfContactForm button[type="submit"]');
        if (submitButton) submitButton.disabled = true;
        return snapshot.innerHTML;
      });
      const output = path.join(root, 'dist', file);
      const source = await readFile(output, 'utf8');
      const rootPattern = /(<div id="app">)[\s\S]*?(<\/div>\s*<\/body>)/;
      if (!rootPattern.test(source) || !/<h1\b/i.test(markup)) throw new Error(`HTML incomplet pour ${file}.`);
      await writeFile(output, source.replace(rootPattern, (_, open, close) => open + markup + close));
    }
    console.log(`Pré-rendu terminé pour ${Object.keys(pages).length} pages.`);
  } finally {
    await browser?.close();
    await new Promise((resolve) => server.httpServer.close(resolve));
  }
}
