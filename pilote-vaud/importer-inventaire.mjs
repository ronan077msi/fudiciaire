import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

// Le générateur du pilote entoure chaque champ de guillemets et double les guillemets littéraux.
function lireCsv(text) {
  const champ = /"((?:[^"]|"")*)"(?:(;)|(\r?\n)|$)/gy;
  text = text.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [], offset = 0;
  while (offset < text.length) {
    const match = champ.exec(text);
    if (!match) throw new Error('Format CSV différent de celui du pilote.');
    offset = champ.lastIndex;
    row.push(match[1].replaceAll('""', '"'));
    if (!match[2]) { rows.push(row); row = []; }
  }
  if (row.length) throw new Error('Ligne CSV incomplète.');
  const [headers, ...records] = rows;
  const required = ['reception','mandat','source_simulee','fichier_original','decision','fichier_kdrive'];
  if (!required.every(key => headers?.includes(key)) || new Set(headers).size !== headers.length)
    throw new Error('En-tête du CSV non reconnu.');
  return records.map(values => {
    if (values.length !== headers.length) throw new Error('Nombre de colonnes incorrect.');
    return Object.fromEntries(headers.map((key, index) => [key, values[index]]));
  });
}

async function sources(root, parent = '') {
  const files = [];
  for (const entry of await readdir(join(root, parent), { withFileTypes: true })) {
    const path = parent ? parent + '/' + entry.name : entry.name;
    if (entry.isDirectory()) files.push(...await sources(root, path));
    if (entry.isFile()) files.push(path);
  }
  return files;
}

export function preparerImport(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS pieces_importees (
    id TEXT PRIMARY KEY, nom TEXT NOT NULL, reception TEXT NOT NULL, mandat TEXT NOT NULL,
    source TEXT NOT NULL, chemin TEXT NOT NULL, empreinte TEXT NOT NULL, contenu BLOB NOT NULL
  )`);
}

export async function importer(db, csv, depot) {
  const inventory = lireCsv(await readFile(csv, 'utf8'));
  const namedPaths = new Set(inventory.map(row => row.fichier_kdrive).filter(path => path.includes('/')));
  const rows = inventory.filter(row => row.decision === 'À vérifier');
  const files = rows.length ? await sources(depot) : [];
  const batch = [];
  for (const row of rows) {
    const path = row.fichier_kdrive;
    const matches = files.filter(file => file === path || (!path.includes('/') && !namedPaths.has(file) && file.endsWith('/' + path)));
    if (matches.length !== 1) throw new Error('Source absente ou ambiguë : ' + path);
    const content = await readFile(join(depot, matches[0]));
    const hash = createHash('sha256').update(content).digest('hex');
    const id = createHash('sha256').update(JSON.stringify([row.reception, row.source_simulee, row.fichier_original])).digest('hex');
    batch.push({ id, row, hash, content, path: matches[0] });
  }
  db.exec('BEGIN IMMEDIATE');
  let added = 0;
  try {
    const find = db.prepare('SELECT empreinte, mandat FROM pieces_importees WHERE id=?');
    const insert = db.prepare('INSERT INTO pieces_importees VALUES (?,?,?,?,?,?,?,?)');
    for (const { id, row, hash, content, path } of batch) {
      const previous = find.get(id);
      if (previous) {
        if (previous.empreinte !== hash || previous.mandat !== row.mandat)
          throw new Error('Contenu ou mandat différent pour une source déjà importée : ' + path);
        continue;
      }
      insert.run(id, row.fichier_original, row.reception, row.mandat, row.source_simulee, path, hash, content);
      added++;
    }
    db.exec('COMMIT');
    return { added, total: rows.length };
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}
