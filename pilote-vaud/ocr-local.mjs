import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = new URL('./ocr-local.ps1', import.meta.url);
const supported = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);
const extension = new Map([
  ['application/pdf', '.pdf'],
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
]);
const imageTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);

export function preparerOcr(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS ocr_results (
    piece TEXT PRIMARY KEY, engine TEXT NOT NULL, status TEXT NOT NULL,
    pages_json TEXT NOT NULL, error TEXT NOT NULL DEFAULT '',
    date_utc TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`);
}

function appelerPowerShell(path, mime, jpegOutputPath = '') {
  return new Promise((resolve, reject) => {
    const args = [
      '-NoLogo', '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
      '-File', fileURLToPath(script), '-Path', path, '-Mime', mime,
    ];
    if (jpegOutputPath) args.push('-JpegOutputPath', jpegOutputPath);
    const child = spawn('powershell.exe', args, { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    const stdout = [];
    const stderr = [];
    let outputBytes = 0;
    let settled = false;
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn(value);
    };
    const timer = setTimeout(() => {
      child.kill();
      finish(reject, new Error('L’OCR local a dépassé 90 secondes.'));
    }, 90_000);
    child.stdout.on('data', chunk => {
      outputBytes += chunk.length;
      if (outputBytes > 5_000_000) {
        child.kill();
        finish(reject, new Error('Le résultat OCR dépasse la limite autorisée.'));
      } else stdout.push(chunk);
    });
    child.stderr.on('data', chunk => stderr.push(chunk));
    child.on('error', error => finish(reject, error));
    child.on('close', code => {
      if (settled) return;
      if (code !== 0) return finish(reject, new Error(Buffer.concat(stderr).toString('utf8').trim() || `OCR local terminé avec le code ${code}.`));
      try { finish(resolve, JSON.parse(Buffer.concat(stdout).toString('utf8'))); }
      catch { finish(reject, new Error('La réponse de l’OCR local est illisible.')); }
    });
  });
}

export async function reconnaitreTexte(contenu, mime) {
  if (!supported.has(mime)) {
    return { engine: 'Windows OCR (fr-FR)', status: 'unsupported-format', pages: [], error: 'Format non pris en charge par l’OCR local. Utilisez un PDF, JPG ou PNG.' };
  }
  const directory = await mkdtemp(join(tmpdir(), 'pfister-ocr-'));
  const path = join(directory, 'document' + extension.get(mime));
  try {
    await writeFile(path, contenu, { flag: 'wx' });
    return await appelerPowerShell(path, mime);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

function creerPdfDepuisJpeg(jpeg, width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width > 50_000 || height > 50_000) {
    throw new Error('Dimensions d’image non valides pour la conversion PDF.');
  }
  const scale = Math.min(0.75, 14_400 / Math.max(width, height));
  const pageWidth = (width * scale).toFixed(2);
  const pageHeight = (height * scale).toFixed(2);
  const commands = Buffer.from(`q\n${pageWidth} 0 0 ${pageHeight} 0 0 cm\n/Im0 Do\nQ\n`, 'ascii');
  const bodies = [
    Buffer.from('<< /Type /Catalog /Pages 2 0 R >>', 'ascii'),
    Buffer.from('<< /Type /Pages /Kids [3 0 R] /Count 1 >>', 'ascii'),
    Buffer.from(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`, 'ascii'),
    Buffer.concat([
      Buffer.from(`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`, 'ascii'),
      jpeg,
      Buffer.from('\nendstream', 'ascii'),
    ]),
    Buffer.concat([
      Buffer.from(`<< /Length ${commands.length} >>\nstream\n`, 'ascii'),
      commands,
      Buffer.from('endstream', 'ascii'),
    ]),
  ];
  const chunks = [Buffer.from('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n', 'binary')];
  const offsets = [0];
  for (let index = 0; index < bodies.length; index++) {
    offsets.push(Buffer.concat(chunks).length);
    chunks.push(Buffer.from(`${index + 1} 0 obj\n`, 'ascii'), bodies[index], Buffer.from('\nendobj\n', 'ascii'));
  }
  const xrefOffset = Buffer.concat(chunks).length;
  const xref = ['xref', `0 ${bodies.length + 1}`, '0000000000 65535 f ', ...offsets.slice(1).map(offset => `${String(offset).padStart(10, '0')} 00000 n `)].join('\n');
  chunks.push(Buffer.from(`${xref}\ntrailer\n<< /Size ${bodies.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`, 'ascii'));
  return Buffer.concat(chunks);
}

export async function convertirImageEnPdf(contenu, mime) {
  if (!imageTypes.has(mime)) throw new Error('La conversion en PDF attend une image JPG, PNG ou WebP.');
  const directory = await mkdtemp(join(tmpdir(), 'pfister-conversion-'));
  const sourcePath = join(directory, 'document' + extension.get(mime));
  const jpegPath = join(directory, 'document-converti.jpg');
  try {
    await writeFile(sourcePath, contenu, { flag: 'wx' });
    await writeFile(jpegPath, Buffer.alloc(0), { flag: 'wx' });
    const ocr = await appelerPowerShell(sourcePath, mime, jpegPath);
    if (ocr.pages?.length !== 1 || !ocr.pages[0].width || !ocr.pages[0].height) {
      throw new Error('Le moteur local n’a pas fourni les dimensions de l’image.');
    }
    const jpeg = await readFile(jpegPath);
    if (jpeg.length < 4 || jpeg.length > 30_000_000 || jpeg[0] !== 0xff || jpeg[1] !== 0xd8) {
      throw new Error('La conversion locale en JPEG a échoué ou dépasse la limite.');
    }
    return { pdf: creerPdfDepuisJpeg(jpeg, ocr.pages[0].width, ocr.pages[0].height), ocr };
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}
