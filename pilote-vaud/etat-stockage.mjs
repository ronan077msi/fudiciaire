import { DatabaseSync } from 'node:sqlite';
import { statSync, statfsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

// Le répertoire et la base doivent déjà exister. Aucun dépôt n’est créé.
const dir = process.env.PFISTER_PILOTE_DIR || join(homedir(), '.pfister-pilote-vaud');
const fichier = join(dir, 'verification.sqlite');
const db = new DatabaseSync(fichier, { readOnly: true });
try {
  const disque = statfsSync(dir);
  const taille = suffixe => statSync(fichier + suffixe, { throwIfNoEntry: false })?.size ?? 0;
  const file = db.prepare(`SELECT statut, count(*) AS pieces, min(date_utc) AS plusAncienneUtc
    FROM traitements_documents GROUP BY statut`).all();
  console.log(JSON.stringify({
    baseOctets: taille(''), journalOctets: taille('-journal'), walOctets: taille('-wal'),
    disponibleVolumeOctets: disque.bavail * disque.bsize, file,
  }, null, 2));
} finally {
  db.close();
}
