import { createHash, randomUUID } from 'node:crypto';
import { access, mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { setTimeout as pause } from 'node:timers/promises';
import { convertirImageEnPdf, reconnaitreTexte } from './ocr-local.mjs';
import { detecterTypeFichier } from './agent-documents.mjs';

const args = process.argv.slice(2);
const once = args.includes('--once');
const positional = args.filter(arg => arg !== '--once');
const rootArg = positional[0] || process.env.PFISTER_KDRIVE;
if (!rootArg) throw new Error('Indiquez la racine du kDrive synchronisé ou définissez PFISTER_KDRIVE.');

const racine = resolve(rootArg);
const depot = join(racine, 'pilote-vaud-test');
const scope = positional[1] || '';
const scopeRoot = resolve(depot, scope);
if (scopeRoot !== depot && !scopeRoot.startsWith(depot + '\\') && !scopeRoot.startsWith(depot + '/')) {
  throw new Error('Le sous-dossier de test doit rester dans pilote-vaud-test.');
}
const sortie = join(racine, 'CLASSEMENT_VAUD_OCR_AGENT_TEST');
const mimeParExtension = new Map([
  ['.pdf', 'application/pdf'], ['.jpg', 'image/jpeg'], ['.jpeg', 'image/jpeg'],
  ['.png', 'image/png'], ['.webp', 'image/webp'],
]);
const nomsTest = /^VD-\d{4}-TEST-[A-Z]-R\d{2}__.+\.(pdf|jpe?g|png|webp)$/i;
const observations = new Map();
const maxFichier = 10_000_000;

async function fichiersRecus(directory, parent = '') {
  const found = [];
  let entries;
  try { entries = await readdir(join(directory, parent), { withFileTypes: true }); }
  catch (error) {
    if (error.code === 'ENOENT') return found;
    throw error;
  }
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const rel = parent ? join(parent, entry.name) : entry.name;
    if (entry.isDirectory()) found.push(...await fichiersRecus(directory, rel));
    else if (entry.isFile() && nomsTest.test(entry.name)) found.push(rel);
  }
  return found;
}

async function atomicWrite(destination, content) {
  await mkdir(dirname(destination), { recursive: true });
  const temporary = destination + '.' + randomUUID() + '.tmp';
  try {
    await writeFile(temporary, content, { flag: 'wx' });
    try { await rename(temporary, destination); }
    catch (error) {
      if (error.code !== 'EEXIST' && error.code !== 'EPERM') throw error;
      const current = await readFile(destination).catch(() => null);
      if (current?.equals(content)) await rm(temporary, { force: true });
      else {
        await rm(destination, { force: true });
        await rename(temporary, destination);
      }
    }
  } finally {
    await rm(temporary, { force: true });
  }
}

async function traiter(relativeSource) {
  const sourcePath = join(depot, relativeSource);
  const sourceStat = await stat(sourcePath);
  if (sourceStat.size <= 0 || sourceStat.size > maxFichier) throw new Error('Le fichier est vide ou dépasse 10 Mo.');
  const content = await readFile(sourcePath);
  const sourceHash = createHash('sha256').update(content).digest('hex');
  const extension = extname(sourcePath).toLowerCase();
  const declaredMime = mimeParExtension.get(extension);
  const detectedMime = detecterTypeFichier(content);
  const safeName = relativeSource.split(/[\\/]/).pop();
  const basename = safeName.replace(/\.[^.]+$/, '').replace(/[^A-Za-z0-9._-]+/g, '_').slice(0, 120);
  const stem = `${basename}__${sourceHash.slice(0, 12)}`;
  const pdfPath = join(sortie, stem + '.pdf');
  const reportPath = join(sortie, stem + '.ocr.json');
  const previous = await readFile(reportPath, 'utf8').then(JSON.parse).catch(() => null);
  if (previous?.source_sha256 === sourceHash && await access(pdfPath).then(() => true).catch(() => false)) {
    return { source: relativeSource, status: 'déjà traité', pdf: pdfPath };
  }

  if (!detectedMime || detectedMime !== declaredMime) {
    const report = {
      source: relativeSource,
      source_sha256: sourceHash,
      type_annonce: declaredMime || 'extension inconnue',
      type_detecte: detectedMime || 'inconnu',
      statut: 'À vérifier',
      erreur: 'Le type détecté ne correspond pas au nom du fichier ou n’est pas pris en charge.',
      date_utc: new Date().toISOString(),
    };
    await atomicWrite(reportPath, Buffer.from(JSON.stringify(report, null, 2), 'utf8'));
    return { source: relativeSource, status: 'À vérifier', pdf: '' };
  }

  const processed = detectedMime === 'application/pdf'
    ? { pdf: content, ocr: await reconnaitreTexte(content, detectedMime), conversion: 'PDF conservé' }
    : { ...await convertirImageEnPdf(content, detectedMime), conversion: 'Image convertie en PDF' };
  const report = {
    source: relativeSource,
    source_sha256: sourceHash,
    type_detecte: detectedMime,
    conversion: processed.conversion,
    statut: processed.ocr.status === 'no-text-detected' ? 'À vérifier' : 'OCR terminé',
    moteur: processed.ocr.engine,
    ocr_statut: processed.ocr.status,
    pages: processed.ocr.pages,
    pdf_genere: stem + '.pdf',
    date_utc: new Date().toISOString(),
  };
  await atomicWrite(pdfPath, processed.pdf);
  await atomicWrite(reportPath, Buffer.from(JSON.stringify(report, null, 2), 'utf8'));
  return { source: relativeSource, status: report.statut, pdf: pdfPath };
}

async function scan({ immediat = false } = {}) {
  const files = await fichiersRecus(depot, scope);
  for (const file of files) {
    try {
      if (!immediat) {
        const info = await stat(join(depot, file));
        const signature = `${info.size}:${info.mtimeMs}`;
        const previous = observations.get(file);
        if (!previous || previous.signature !== signature) {
          observations.set(file, { signature, since: Date.now() });
          continue;
        }
        if (Date.now() - previous.since < 2_000) continue;
      }
      const result = await traiter(file);
      console.log(`${result.status} · ${result.source}${result.pdf ? ' → ' + result.pdf : ''}`);
    } catch (error) {
      console.error(`À vérifier · ${file} · ${error.message || error}`);
    }
  }
}

await mkdir(sortie, { recursive: true });
if (once) {
  await scan({ immediat: true });
  process.exit(0);
}

console.log(`Agent kDrive prêt. Surveillance de ${depot}; résultats dans ${sortie}. Ctrl+C pour arrêter.`);
await scan();
for (;;) {
  await pause(3_000);
  await scan();
}
